CREATE TABLE `site_schedules` (
	`id` int AUTO_INCREMENT NOT NULL,
	`scheduleKey` varchar(64) NOT NULL,
	`scheduleCronTaskUid` varchar(65) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `site_schedules_id` PRIMARY KEY(`id`),
	CONSTRAINT `site_schedules_scheduleKey_unique` UNIQUE(`scheduleKey`),
	CONSTRAINT `site_schedules_scheduleCronTaskUid_unique` UNIQUE(`scheduleCronTaskUid`)
);
--> statement-breakpoint
ALTER TABLE `announcements` MODIFY COLUMN `status` enum('borrador','programado','publicado','archivado') NOT NULL DEFAULT 'borrador';--> statement-breakpoint
ALTER TABLE `announcements` ADD `scheduledFor` timestamp;