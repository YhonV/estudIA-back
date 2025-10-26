import { Injectable } from '@nestjs/common';

@Injectable()
export class DocumentsService {
    
    async extractTextFromFile(file: Express.Multer.File){
        const pdfParse = require('pdf-parse');
        const mammoth = require('mammoth');
        const buffer = file.buffer;

        if(file.mimetype == 'application/pdf') {
            const data = await pdfParse(buffer);
            return { text: data.text}
        }

        if (file.mimetype == 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'){
            const result = await mammoth.extractRawText({ buffer });
            return { text: result.value}
        }

    }
}
