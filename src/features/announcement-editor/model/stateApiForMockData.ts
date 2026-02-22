import { baseApi, mockStateDb } from "@/shared/api";
import type {
	AnnouncementGetQueryResult,
	AnnouncementUpdateCommand,
	AnnouncementUpdateCommandResult,
	GetHealthCheck200Response
} from '@/shared/api';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const stateApiForMockData = baseApi.injectEndpoints({
	endpoints: (build) => ({
		getAnnouncement: build.query<AnnouncementGetQueryResult, void>({
			queryFn: async () => {
				await sleep(200);
				const res = mockStateDb.getAnnouncement();

				return {data: res};
			},
			providesTags: ['Announcement']
		}),
		updateAnnouncement: build.mutation<AnnouncementUpdateCommandResult, AnnouncementUpdateCommand>({
			queryFn: async (body) => {
				await sleep(300);
				const res = mockStateDb.updateAnnouncement(body);

				return {data: res}
			},
			invalidatesTags: ['Announcement']
		}),
		getHealthCheck: build.query<GetHealthCheck200Response, void>({
			queryFn: async () => {
				await sleep(300);
				const res = mockStateDb.getHealthCheck();

				return {data: res};
			}
		})
	}),

})

export const { useGetAnnouncementQuery, useUpdateAnnouncementMutation, useGetHealthCheckQuery } = stateApiForMockData;