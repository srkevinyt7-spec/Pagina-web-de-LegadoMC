CREATE TABLE `announcements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(180) NOT NULL,
	`title` varchar(180) NOT NULL,
	`excerpt` varchar(320) NOT NULL,
	`content` text NOT NULL,
	`category` enum('actualizacion','evento','importante','comunidad') NOT NULL,
	`status` enum('borrador','publicado','archivado') NOT NULL DEFAULT 'borrador',
	`isFeatured` boolean NOT NULL DEFAULT false,
	`imageUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`publishedAt` timestamp,
	CONSTRAINT `announcements_id` PRIMARY KEY(`id`),
	CONSTRAINT `announcements_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `notification_preferences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`visitorId` varchar(80) NOT NULL,
	`wantsNotifications` boolean NOT NULL DEFAULT false,
	`important` boolean NOT NULL DEFAULT true,
	`updates` boolean NOT NULL DEFAULT false,
	`events` boolean NOT NULL DEFAULT false,
	`community` boolean NOT NULL DEFAULT false,
	`browserPermission` varchar(24) NOT NULL DEFAULT 'default',
	`pushEndpoint` text,
	`pushP256dh` text,
	`pushAuth` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `notification_preferences_id` PRIMARY KEY(`id`),
	CONSTRAINT `notification_preferences_visitorId_unique` UNIQUE(`visitorId`)
);
