import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CartService } from './cart.service';
import { AddToCartDto, UpdateCartItemDto } from './dto/cart.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';

@ApiTags('Cart')
@Controller('cart')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @ApiOperation({ summary: 'Get user cart' })
  @ApiResponse({ status: 200, description: 'Cart retrieved successfully' })
  async getCart(@Request() req): Promise<ApiResponseDto<any>> {
    const cart = await this.cartService.getCart(req.user.id);
    return ApiResponseDto.success(cart, 'Cart retrieved successfully');
  }

  @Post('add')
  @ApiOperation({ summary: 'Add item to cart' })
  @ApiResponse({ status: 201, description: 'Item added to cart successfully' })
  async addToCart(
    @Request() req,
    @Body() addToCartDto: AddToCartDto,
  ): Promise<ApiResponseDto<any>> {
    const cartItem = await this.cartService.addToCart(req.user.id, addToCartDto);
    return ApiResponseDto.success(cartItem, 'Item added to cart successfully');
  }

  @Put(':itemId')
  @ApiOperation({ summary: 'Update cart item quantity' })
  @ApiResponse({ status: 200, description: 'Cart item updated successfully' })
  async updateCartItem(
    @Request() req,
    @Param('itemId') itemId: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ): Promise<ApiResponseDto<any>> {
    const cartItem = await this.cartService.updateCartItem(req.user.id, itemId, updateCartItemDto);
    return ApiResponseDto.success(cartItem, 'Cart item updated successfully');
  }

  @Delete(':itemId')
  @ApiOperation({ summary: 'Remove item from cart' })
  @ApiResponse({ status: 200, description: 'Item removed from cart successfully' })
  async removeFromCart(
    @Request() req,
    @Param('itemId') itemId: string,
  ): Promise<ApiResponseDto<any>> {
    const result = await this.cartService.removeFromCart(req.user.id, itemId);
    return ApiResponseDto.success(result, 'Item removed from cart successfully');
  }

  @Delete()
  @ApiOperation({ summary: 'Clear cart' })
  @ApiResponse({ status: 200, description: 'Cart cleared successfully' })
  async clearCart(@Request() req): Promise<ApiResponseDto<any>> {
    const result = await this.cartService.clearCart(req.user.id);
    return ApiResponseDto.success(result, 'Cart cleared successfully');
  }
}
