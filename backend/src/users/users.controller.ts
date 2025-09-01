import { Controller, Get, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/users.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get user profile' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully' })
  async getProfile(@Request() req): Promise<ApiResponseDto<any>> {
    const profile = await this.usersService.getProfile(req.user.id);
    return ApiResponseDto.success(profile, 'Profile retrieved successfully');
  }

  @Put('profile')
  @ApiOperation({ summary: 'Update user profile' })
  @ApiResponse({ status: 200, description: 'Profile updated successfully' })
  async updateProfile(
    @Request() req,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<ApiResponseDto<any>> {
    const updatedProfile = await this.usersService.update(req.user.id, updateUserDto);
    return ApiResponseDto.success(updatedProfile, 'Profile updated successfully');
  }

  @Get()
  @ApiOperation({ summary: 'Get all users (Admin only)' })
  @ApiResponse({ status: 200, description: 'Users retrieved successfully' })
  async findAll(): Promise<ApiResponseDto<any>> {
    const users = await this.usersService.findAll();
    return ApiResponseDto.success(users, 'Users retrieved successfully');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User retrieved successfully' })
  async findOne(@Param('id') id: string): Promise<ApiResponseDto<any>> {
    const user = await this.usersService.findById(id);
    return ApiResponseDto.success(user, 'User retrieved successfully');
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update user by ID' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<ApiResponseDto<any>> {
    const updatedUser = await this.usersService.update(id, updateUserDto);
    return ApiResponseDto.success(updatedUser, 'User updated successfully');
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user by ID' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  async remove(@Param('id') id: string): Promise<ApiResponseDto<any>> {
    await this.usersService.remove(id);
    return ApiResponseDto.success(null, 'User deleted successfully');
  }
}
