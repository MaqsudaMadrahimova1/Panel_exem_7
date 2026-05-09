import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateGroupDto {
  @ApiProperty({ example: 'Backend Node.js' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'Software Engineering' })
  @IsString()
  @IsNotEmpty()
  direction!: string;

  @ApiProperty({ example: 'Eshmatov Toshmat' })
  @IsString()
  @IsNotEmpty()
  teacherName!: string;

  @ApiProperty({ example: ['Du', 'Chor', 'Ju'] })
  @IsArray()
  days!: string[];

  @ApiProperty({ example: '18:00' })
  @IsString()
  @IsNotEmpty()
  startTime!: string;

  @ApiProperty({ example: '5-xona' })
  @IsString()
  @IsNotEmpty()
  room!: string;

  @ApiProperty({ example: 600000 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  price?: number;
}
