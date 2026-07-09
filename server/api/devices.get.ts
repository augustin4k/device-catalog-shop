import { CatalogQuerySchema, DeviceSchema, type Device } from '~/lib/types';
import seed from '~/lib/seed';

const devices: Device[] = seed.items.map((d) => DeviceSchema.parse(d));

export default defineEventHandler((event) => {
    const queryResult = getQuery(event);

    const parsedQuery = CatalogQuerySchema.safeParse(queryResult);

    if (!parsedQuery.success) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid filter or sort parameters provided.',
        });
    }

    const { brand, minPrice, maxPrice, sortBy } = parsedQuery.data;

    const page = Math.max(1, parseInt(queryResult.page as string || '1', 10));
    const limit = Math.max(1, parseInt(queryResult.limit as string || '6', 10));

    const filtered = devices.filter((device) => {
        const matchesBrand = brand
            ? device.brand.toLowerCase() === brand.toLowerCase()
            : true;
        const matchesMinPrice = device.priceMDL >= minPrice;
        const matchesMaxPrice = device.priceMDL <= maxPrice;
        return matchesBrand && matchesMinPrice && matchesMaxPrice;
    });

    if (sortBy === 'price_asc') filtered.sort((a, b) => a.priceMDL - b.priceMDL);
    if (sortBy === 'price_desc') filtered.sort((a, b) => b.priceMDL - a.priceMDL);
    if (sortBy === 'brand') filtered.sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));

    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    
    const paginatedItems = filtered.slice(startIndex, startIndex + limit);

    return {
        items: paginatedItems,
        pagination: {
            totalItems,
            totalPages,
            currentPage: page,
            limit
        }
    };
});