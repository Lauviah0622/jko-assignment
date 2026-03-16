import { apiClient } from '#/utils/api';
import { t } from '#/utils/telemetry';
import {
  useInfiniteQuery,
} from '@tanstack/react-query';
import { z } from 'zod';

type Params = {
  type?: string;
  search?: string;
  perPage?: number;
  page?: number;
};

const CharityItemSchema = z.object({
  avatar: z.string().url({ message: '必須是有效的 URL' }), // 如果只是普通字串，用 z.string() 即可
  name: z.string().min(1, { message: '名稱不能為空' }),
  desc: z.string(),
  types: z.array(z.string()),
});

// 定義 Body 的 Schema
const CharityDataSchema = z.object({
  hasNextPage: z.boolean(),
  perPage: z.number().int().positive(),
  page: z.number().int().nonnegative(),
  search: z.string(),
  data: z.array(CharityItemSchema),
});

// 如果你需要從 Schema 反推 TypeScript 型別（可選）
export type CharityItem = z.infer<typeof CharityItemSchema>;
export type CharityData = z.infer<typeof CharityDataSchema>;

const fetchCharity = async (params: Params) => {
  const response = await apiClient<CharityData>({
    url: '/charity',
    params,
  });

  try {
    return CharityDataSchema.parse(response.body);
  } catch (err) {
    if (err instanceof Error) {
      t.error('api', err.message);
      return;
    }

    t.error('api', 'format error');
  }
};

export const useCharities = (params: Params) => {
  const query = useInfiniteQuery({
    queryKey: ['projects', params],
    queryFn: async (ctx: { pageParam: number }) => {
      const response = await fetchCharity({
        perPage: params?.perPage ?? 10,
        page: ctx.pageParam,
        search: params.search,
        type: params.type,
      });

      return response;
    },
    getNextPageParam: (lastGroup) => {
      return lastGroup?.hasNextPage ? lastGroup.page + 1 : undefined;
    },
      
    initialPageParam: 1,
  });

  return query;
};
