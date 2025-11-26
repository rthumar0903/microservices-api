import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { OrdersModule } from './orders.module';

async function bootstrap() {
  const app =
    await NestFactory.createMicroservice<MicroserviceOptions>(OrdersModule, {
      transport: Transport.TCP,
      options: {
        port: parseInt(process.env.ORDERS_PORT ?? '4003', 10),
      },
    });

  await app.listen();
}

bootstrap();
