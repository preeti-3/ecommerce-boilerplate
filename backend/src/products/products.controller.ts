import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto } from './dto/products.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({ status: 200, description: 'Products retrieved successfully' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'sortBy', required: false, type: String })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['asc', 'desc'] })
  async findAll(@Query() paginationDto: PaginationDto): Promise<ApiResponseDto<any>> {
    const result = await this.productsService.findAll(paginationDto);
    return ApiResponseDto.success(result.products, 'Products retrieved successfully', result.meta);
  }

  @Get('featured')
  @ApiOperation({ summary: 'Get featured products' })
  @ApiResponse({ status: 200, description: 'Featured products retrieved successfully' })
  async getFeaturedProducts(): Promise<ApiResponseDto<any>> {
    const products = await this.productsService.getFeaturedProducts();
    return ApiResponseDto.success(products, 'Featured products retrieved successfully');
  }

  @Get('categories')
  @ApiOperation({ summary: 'Get all categories' })
  @ApiResponse({ status: 200, description: 'Categories retrieved successfully' })
  async getCategories(): Promise<ApiResponseDto<any>> {
    const categories = await this.productsService.getCategories();
    return ApiResponseDto.success(categories, 'Categories retrieved successfully');
  }

  @Get('category/:categoryId')
  @ApiOperation({ summary: 'Get products by category' })
  @ApiResponse({ status: 200, description: 'Products retrieved successfully' })
  async findByCategory(
    @Param('categoryId') categoryId: string,
    @Query() paginationDto: PaginationDto,
  ): Promise<ApiResponseDto<any>> {
    const result = await this.productsService.findByCategory(categoryId, paginationDto);
    return ApiResponseDto.success(result.products, 'Products retrieved successfully', result.meta);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get product by slug' })
  @ApiResponse({ status: 200, description: 'Product retrieved successfully' })
  async findOne(@Param('slug') slug: string): Promise<ApiResponseDto<any>> {
    const product = await this.productsService.findOne(slug);
    return ApiResponseDto.success(product, 'Product retrieved successfully');
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new product (Admin only)' })
  @ApiResponse({ status: 201, description: 'Product created successfully' })
  async create(@Body() createProductDto: CreateProductDto): Promise<ApiResponseDto<any>> {
    const product = await this.productsService.create(createProductDto);
    return ApiResponseDto.success(product, 'Product created successfully');
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product (Admin only)' })
  @ApiResponse({ status: 200, description: 'Product updated successfully' })
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<ApiResponseDto<any>> {
    const product = await this.productsService.update(id, updateProductDto);
    return ApiResponseDto.success(product, 'Product updated successfully');
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product (Admin only)' })
  @ApiResponse({ status: 200, description: 'Product deleted successfully' })
  async remove(@Param('id') id: string): Promise<ApiResponseDto<any>> {
    await this.productsService.remove(id);
    return ApiResponseDto.success(null, 'Product deleted successfully');
  }
}
