CREATE TABLE `announcement_comments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`announcementId` int NOT NULL,
	`accountId` int NOT NULL,
	`body` varchar(600) NOT NULL,
	`status` enum('visible','oculto','eliminado') NOT NULL DEFAULT 'visible',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `announcement_comments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `announcement_likes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`announcementId` int NOT NULL,
	`accountId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `announcement_likes_id` PRIMARY KEY(`id`),
	CONSTRAINT `announcement_likes_account_unique` UNIQUE(`announcementId`,`accountId`)
);
