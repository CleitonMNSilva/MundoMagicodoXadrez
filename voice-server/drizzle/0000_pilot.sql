CREATE TABLE `pilot_credentials` (`id` integer PRIMARY KEY NOT NULL CHECK (`id`=1), `iv` text NOT NULL, `ciphertext` text NOT NULL);
--> statement-breakpoint
CREATE TABLE `pilot_quota` (`id` integer PRIMARY KEY NOT NULL CHECK (`id`=1), `chars` integer DEFAULT 0 NOT NULL CHECK (`chars`>=0 AND `chars`<=1000));
