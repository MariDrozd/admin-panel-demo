import type { AnnouncementDto, AnnouncementGetQueryResult, AnnouncementUpdateCommand, AnnouncementUpdateCommandResult, GetHealthCheck200Response } from '@/shared/api';

const LS_KEY = 'demo_state_announcement';

const readLS = (): AnnouncementDto | null => {
  const raw = localStorage.getItem(LS_KEY);
  return raw ? (JSON.parse(raw) as AnnouncementDto) : null;
};

const writeLS = (value: AnnouncementDto | null): void => {
  if (value === null) {
    localStorage.removeItem(LS_KEY);
  } else {
    localStorage.setItem(LS_KEY, JSON.stringify(value));
  }
};

let announcement: AnnouncementDto | null =
  readLS() ?? {
    message: 'Demo: announcement from mock API',
    icon_url: null,
    is_application_available: true,
  };

export const mockStateDb = {
  getAnnouncement(): AnnouncementGetQueryResult {
    return { announcement };
  },

  updateAnnouncement(cmd: AnnouncementUpdateCommand):AnnouncementUpdateCommandResult {
    const next = cmd.announcement ?? null;

    announcement = next;
    writeLS(next);
    return { announcement };
  },

  getHealthCheck(): GetHealthCheck200Response {
    return { status: 'ok' };
  },
};
