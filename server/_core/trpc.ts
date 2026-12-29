import { NOT_ADMIN_ERR_MSG, UNAUTHED_ERR_MSG } from '@shared/const';
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { TrpcContext } from "./context";
import { canManageAccounts, canManageAnnouncements } from "../rolePermissions";
import { hasPermission } from "../rolePermissions";
import type { PermissionKey } from "../../shared/staffAccess";

const t = initTRPC.context<TrpcContext>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;

const requireUser = t.middleware(async opts => {
  const { ctx, next } = opts;

  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

export const protectedProcedure = t.procedure.use(requireUser);

export const localAccountProcedure = t.procedure.use(
  t.middleware(async opts => {
    if (!opts.ctx.localAccount) throw new TRPCError({ code: "UNAUTHORIZED", message: "Inicia sesión con tu cuenta de LegadoMC." });
    return opts.next({ ctx: { ...opts.ctx, localAccount: opts.ctx.localAccount } });
  }),
);

const isStaff = (ctx: TrpcContext) => canManageAnnouncements(ctx.localAccount?.role, ctx.user?.role === "admin");
const isAccountAdmin = (ctx: TrpcContext) => canManageAccounts(ctx.localAccount?.role, ctx.user?.role === "admin");

export const adminProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;

    if (!isStaff(ctx)) {
      throw new TRPCError({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }

    return next({
      ctx: {
        ...ctx,
        user: ctx.user,
      },
    });
  }),
);

export const accountAdminProcedure = t.procedure.use(
  t.middleware(async opts => {
    if (!isAccountAdmin(opts.ctx)) throw new TRPCError({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    return opts.next({ ctx: opts.ctx });
  }),
);

export const permissionProcedure = (permission: PermissionKey) => t.procedure.use(
  t.middleware(async opts => {
    if (!hasPermission(opts.ctx.localAccount, permission, opts.ctx.user?.role === "admin")) {
      throw new TRPCError({ code: "FORBIDDEN", message: "Tu rango no tiene ese permiso." });
    }
    return opts.next({ ctx: opts.ctx });
  }),
);
