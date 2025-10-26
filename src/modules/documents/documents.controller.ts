import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { readFile } from 'fs/promises';
import mammoth from 'mammoth';
import PDFParse from 'pdf-parse';
import { DocumentsService } from './documents.service';

@Controller('documents')
export class DocumentsController {
    
    constructor(private documentService: DocumentsService){}

    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    async uploadFile(@UploadedFile() file: Express.Multer.File){
        return await this.documentService.extractTextFromFile(file);
    }

}
