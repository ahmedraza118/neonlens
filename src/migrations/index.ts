import * as migration_20261018_113204_initial from './20261018_113204_initial';
import * as migration_20261018_131450_blob_storage_fields from './20261018_131450_blob_storage_fields';
import * as migration_20261103_210221_localization_video_carousel from './20261103_210221_localization_video_carousel';
import * as migration_20261103_215652_localized_slugs from './20261103_215652_localized_slugs';
import * as migration_20261105_213740_localized_venue_names from './20261105_213740_localized_venue_names';
import * as migration_20261108_202934_growth_analytics_chat from './20261108_202934_growth_analytics_chat';
import * as migration_20261113_210024_team from './20261113_210024_team';
import * as migration_20261113_213051_team_skills from './20261113_213051_team_skills';
import * as migration_20261114_095618_service_gallery_area_index from './20261114_095618_service_gallery_area_index';
import * as migration_20261201_170843_gallery_sections_photo_title from './20261201_170843_gallery_sections_photo_title';
import * as migration_20261210_175239_growth_tasks from './20261210_175239_growth_tasks';
import * as migration_20261212_155814_collaborators from './20261212_155814_collaborators';

export const migrations = [
  {
    up: migration_20261018_113204_initial.up,
    down: migration_20261018_113204_initial.down,
    name: '20261018_113204_initial',
  },
  {
    up: migration_20261018_131450_blob_storage_fields.up,
    down: migration_20261018_131450_blob_storage_fields.down,
    name: '20261018_131450_blob_storage_fields',
  },
  {
    up: migration_20261103_210221_localization_video_carousel.up,
    down: migration_20261103_210221_localization_video_carousel.down,
    name: '20261103_210221_localization_video_carousel',
  },
  {
    up: migration_20261103_215652_localized_slugs.up,
    down: migration_20261103_215652_localized_slugs.down,
    name: '20261103_215652_localized_slugs',
  },
  {
    up: migration_20261105_213740_localized_venue_names.up,
    down: migration_20261105_213740_localized_venue_names.down,
    name: '20261105_213740_localized_venue_names',
  },
  {
    up: migration_20261108_202934_growth_analytics_chat.up,
    down: migration_20261108_202934_growth_analytics_chat.down,
    name: '20261108_202934_growth_analytics_chat',
  },
  {
    up: migration_20261113_210024_team.up,
    down: migration_20261113_210024_team.down,
    name: '20261113_210024_team',
  },
  {
    up: migration_20261113_213051_team_skills.up,
    down: migration_20261113_213051_team_skills.down,
    name: '20261113_213051_team_skills',
  },
  {
    up: migration_20261114_095618_service_gallery_area_index.up,
    down: migration_20261114_095618_service_gallery_area_index.down,
    name: '20261114_095618_service_gallery_area_index',
  },
  {
    up: migration_20261201_170843_gallery_sections_photo_title.up,
    down: migration_20261201_170843_gallery_sections_photo_title.down,
    name: '20261201_170843_gallery_sections_photo_title',
  },
  {
    up: migration_20261210_175239_growth_tasks.up,
    down: migration_20261210_175239_growth_tasks.down,
    name: '20261210_175239_growth_tasks',
  },
  {
    up: migration_20261212_155814_collaborators.up,
    down: migration_20261212_155814_collaborators.down,
    name: '20261212_155814_collaborators'
  },
];
