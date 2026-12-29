ALTER TABLE `local_accounts` ADD `staffRole` varchar(64) DEFAULT 'miembros' NOT NULL;--> statement-breakpoint
ALTER TABLE `local_accounts` ADD `permissionKeys` text;