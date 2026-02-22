export interface AnnouncementDto {
  message: string;
  icon_url?: string | null;
  is_application_available: boolean;
}
export interface AnnouncementGetQueryResult {
  announcement?: AnnouncementDto | null;
}
export interface AnnouncementUpdateCommand {
  announcement?: AnnouncementDto | null;
}
export interface AnnouncementUpdateCommandResult {
  announcement?: AnnouncementDto | null;
}
export interface GetHealthCheck200Response {
  status?: string;
}
