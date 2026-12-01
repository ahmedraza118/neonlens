import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`services_gallery_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`services_gallery_sections_order_idx\` ON \`services_gallery_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`services_gallery_sections_parent_id_idx\` ON \`services_gallery_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`services_gallery_sections_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`services_gallery_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`services_gallery_sections_locales_locale_parent_id_unique\` ON \`services_gallery_sections_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`services_gallery_sections_locales_parent_id_idx\` ON \`services_gallery_sections_locales\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`media_locales\` ADD \`title\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`services_gallery_sections\`;`)
  await db.run(sql`DROP TABLE \`services_gallery_sections_locales\`;`)
  await db.run(sql`ALTER TABLE \`media_locales\` DROP COLUMN \`title\`;`)
}
