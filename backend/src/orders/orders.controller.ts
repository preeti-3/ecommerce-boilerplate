import { Controller, Get, Post, Put, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OrdersService } from './orders.service';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/orders.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';

@ApiTags('Orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create new order' })
  @ApiResponse({ status: 201, description: 'Order created successfully' })
  async create(
    @Request() req,
    @Body() createOrderDto: CreateOrderDto,
  ): Promise<ApiResponseDto<any>> {
    const order = await this.ordersService.create(req.user.id, createOrderDto);
    return ApiResponseDto.success(order, 'Order created successfully');
  }

  @Get()
  @ApiOperation({ summary: 'Get user orders' })
  @ApiResponse({ status: 200, description: 'Orders retrieved successfully' })
  async findAll(@Request() req): Promise<ApiResponseDto<any>> {
    const isAdmin = req.user.role === 'ADMIN';
    const orders = await this.ordersService.findAll(req.user.id, isAdmin);
    return ApiResponseDto.success(orders, 'Orders retrieved successfully');
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get order statistics (Admin only)' })
  @ApiResponse({ status: 200, description: 'Order statistics retrieved successfully' })
  async getStats(@Request() req): Promise<ApiResponseDto<any>> {
    if (req.user.role !== 'ADMIN') {
      return ApiResponseDto.error('Access denied');
    }
    
    const stats = await this.ordersService.getOrderStats();
    return ApiResponseDto.success(stats, 'Order statistics retrieved successfully');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order by ID' })
  @ApiResponse({ status: 200, description: 'Order retrieved successfully' })
  async findOne(@Request() req, @Param('id') id: string): Promise<ApiResponseDto<any>> {
    const isAdmin = req.user.role === 'ADMIN';
    const order = await this.ordersService.findOne(id, req.user.id, isAdmin);
    return ApiResponseDto.success(order, 'Order retrieved successfully');
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update order status (Admin only)' })
  @ApiResponse({ status: 200, description: 'Order status updated successfully' })
  async updateStatus(
    @Request() req,
    @Param('id') id: string,
    @Body() updateOrderStatusDto: UpdateOrderStatusDto,
  ): Promise<ApiResponseDto<any>> {
    if (req.user.role !== 'ADMIN') {
      return ApiResponseDto.error('Access denied');
    }

    const order = await this.ordersService.updateStatus(id, updateOrderStatusDto, true);
    return ApiResponseDto.success(order, 'Order status updated successfully');
  }
}
