import { Module } from "@nestjs/common";
import { MulterModule } from "@nestjs/platform-express";
import { FileUploadController } from "./app.controller";
import { NestFactory } from "@nestjs/core";


@Module({
  imports: [
    MulterModule.register({
      dest: './uploads',  //golbal aayitt
    }),
  ],
  controllers: [FileUploadController],
  providers: [],
})
export class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
  console.log('POSTMAN: http://localhost:3000/upload/single');

}

if (process.env.NODE_ENV !== 'test') {
  bootstrap();
}