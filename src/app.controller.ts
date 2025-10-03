import { Controller, Post, UploadedFile, UseInterceptors, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@Controller('upload')
export class FileUploadController {
  
  @Post('single')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
      }),
    }),
  )
  
  uploadSingleFile(@UploadedFile() file: Express.Multer.File) {
    console.log('Uploaded File:', file); 
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    return {
      message: 'File uploaded successfully!',
      filename: file.filename,
      originalname: file.originalname,
      size: file.size
    };
  }
}
