import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminService } from './admin.service';
import { ApiResponseDto } from '../common/dto/api-response.dto';

@ApiTags('Admin')
@Controller('admin')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  private checkAdminRole(req: any) {
    if (req.user.role !== 'ADMIN') {
      throw new Error('Access denied. Admin role required.');
    }
  }

  @Get('dashboard')
  @ApiOperation({ summary: 'Get admin dashboard stats' })
  @ApiResponse({ status: 200, description: 'Dashboard stats retrieved successfully' })
  async getDashboardStats(@Request() req): Promise<ApiResponseDto<any>> {
    this.checkAdminRole(req);
    const stats = await this.adminService.getDashboardStats();
    return ApiResponseDto.success(stats, 'Dashboard stats retrieved successfully');
  }

  @Get('stats/users')
  @ApiOperation({ summary: 'Get user statistics' })
  @ApiResponse({ status: 200, description: 'User stats retrieved successfully' })
  async getUserStats(@Request() req): Promise<ApiResponseDto<any>> {
    this.checkAdminRole(req);
    const stats = await this.adminService.getUserStats();
    return ApiResponseDto.success(stats, 'User stats retrieved successfully');
  }

  @Get('stats/products')
  @ApiOperation({ summary: 'Get product statistics' })
  @ApiResponse({ status: 200, description: 'Product stats retrieved successfully' })
  async getProductStats(@Request() req): Promise<ApiResponseDto<any>> {
    this.checkAdminRole(req);
    const stats = await this.adminService.getProductStats();
    return ApiResponseDto.success(stats, 'Product stats retrieved successfully');
  }

  @Get('stats/orders')
  @ApiOperation({ summary: 'Get order statistics' })
  @ApiResponse({ status: 200, description: 'Order stats retrieved successfully' })
  async getOrderStats(@Request() req): Promise<ApiResponseDto<any>> {
    this.checkAdminRole(req);
    const stats = await this.adminService.getOrderStats();
    return ApiResponseDto.success(stats, 'Order stats retrieved successfully');
  }

  @Get('activity')
  @ApiOperation({ summary: 'Get recent activity' })
  @ApiResponse({ status: 200, description: 'Recent activity retrieved successfully' })
  async getRecentActivity(@Request() req): Promise<ApiResponseDto<any>> {
    this.checkAdminRole(req);
    const activity = await this.adminService.getRecentActivity();
    return ApiResponseDto.success(activity, 'Recent activity retrieved successfully');
  }
}
