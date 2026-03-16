import { apiClient } from "#/utils/api";
import { useQuery } from '@tanstack/react-query';
import { z } from "zod";
import { t } from "#/utils/telemetry";

const CategorySchema = z.object({
  name: z.string(),
  key: z.string()
});

const CategoriesSchema =  z.array(CategorySchema);

const fetchCategories = async () => {
  try {
    const response = await apiClient({
      url: '/categories',
    });
  
    return CategoriesSchema.parse(response.body)

  } catch (err) {
    if (err instanceof Error) {
      t.error('api', err.message);
      return; 
    }

    t.error('api', 'format error');
  }
};

type Response = Awaited<ReturnType<typeof fetchCategories>>

type Options = Parameters<typeof useQuery<Response>>[0]

export const useCategories = (options?: Options ) => {
  return useQuery({
    ...options,
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });
};
