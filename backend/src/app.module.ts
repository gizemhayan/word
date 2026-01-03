// app.module.ts
import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { WordModule } from './word/word.module';
import { CorsMiddleware } from './cors.middleware';

// BU DOSYA PROJENİN CORE DOSYASIDIR ELLEMEYİNİZ
@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/Algoritma', {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
    }),
    AuthModule,
    WordModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CorsMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
