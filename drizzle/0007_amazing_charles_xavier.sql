ALTER TABLE `announcements` ADD `imageSpoiler` boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `announcements` ADD `discordMessageId` varchar(32);--> statement-breakpoint
ALTER TABLE `announcements` ADD CONSTRAINT `announcements_discordMessageId_unique` UNIQUE(`discordMessageId`);