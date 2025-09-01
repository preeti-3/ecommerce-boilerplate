import { IsString, IsNumber, IsArray, IsOptional, IsBoolean, Min, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Wireless Headphones' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'wireless-headphones', description: 'Slug must be a valid string' })
  @IsString()
  slug: string;

  @ApiProperty({ example: 'High-quality wireless headphones' })
  @IsString()
  description: string;

  @ApiProperty({ example: 99.99 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 129.99, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  comparePrice?: number;

  @ApiProperty({ example: ['image1.jpg', 'image2.jpg'] })
  @IsArray()
  @IsString({ each: true })
  images: string[];

  @ApiProperty({ example: 50 })
  @IsNumber()
  @Min(0)
  stock: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  isActive: boolean;

  @ApiProperty({ example: 'category-uuid', description: 'Category ID must be a valid UUID' })
  @IsString()
  categoryId: string;
}

export class UpdateProductDto {
  @ApiProperty({ example: 'Wireless Headphones', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: 'wireless-headphones', required: false })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiProperty({ example: 'High-quality wireless headphones', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 99.99, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;

  @ApiProperty({ example: 129.99, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  comparePrice?: number;

  @ApiProperty({ example: ['image1.jpg', 'image2.jpg'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @ApiProperty({ example: 50, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  stock?: number;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ example: 'category-uuid', required: false })
  @IsOptional()
  @IsString()
  categoryId?: string;
}
