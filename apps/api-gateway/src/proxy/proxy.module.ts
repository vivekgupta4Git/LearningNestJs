import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AuthProxy } from './auth.proxy';

@Module({})
export class ProxyModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthProxy).forRoutes('auth');
  }
}
