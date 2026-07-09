import seed from '~/lib/seed';
import { DeviceSchema, type Device } from '~/lib/types';

const devices: Device[] = seed.items.map((d) => DeviceSchema.parse(d));

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id');
  const device = devices.find((d) => d.id === id);

  if (!device) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Device not found',
    });
  }

  return device;
});