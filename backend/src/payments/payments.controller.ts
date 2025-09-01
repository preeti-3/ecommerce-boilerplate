import { Controller, Post, Body, Param, UseGuards, Request, Headers, RawBodyRequest, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PaymentsService } from './payments.service';
import { CreatePaymentIntentDto } from './dto/payments.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-intent')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create payment intent' })
  @ApiResponse({ status: 201, description: 'Payment intent created successfully' })
  async createPaymentIntent(
    @Request() req,
    @Body() createPaymentIntentDto: CreatePaymentIntentDto,
  ): Promise<ApiResponseDto<any>> {
    const { orderId, amount } = createPaymentIntentDto;
    const result = await this.paymentsService.createPaymentIntent(orderId, amount);
    return ApiResponseDto.success(result, 'Payment intent created successfully');
  }

  @Post('confirm/:paymentIntentId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Confirm payment' })
  @ApiResponse({ status: 200, description: 'Payment confirmed successfully' })
  async confirmPayment(
    @Param('paymentIntentId') paymentIntentId: string,
  ): Promise<ApiResponseDto<any>> {
    const result = await this.paymentsService.confirmPayment(paymentIntentId);
    return ApiResponseDto.success(result, 'Payment confirmed successfully');
  }

  @Post('webhook')
  @ApiOperation({ summary: 'Stripe webhook handler' })
  @ApiResponse({ status: 200, description: 'Webhook processed successfully' })
  async handleWebhook(
    @Headers('stripe-signature') signature: string,
    @Req() request: RawBodyRequest<Request>,
  ): Promise<ApiResponseDto<any>> {
    const result = await this.paymentsService.handleWebhook(signature, request.rawBody);
    return ApiResponseDto.success(result, 'Webhook processed successfully');
  }

  @Post('refund/:paymentIntentId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Refund payment (Admin only)' })
  @ApiResponse({ status: 200, description: 'Refund processed successfully' })
  async refundPayment(
    @Request() req,
    @Param('paymentIntentId') paymentIntentId: string,
    @Body() body: { amount?: number },
  ): Promise<ApiResponseDto<any>> {
    if (req.user.role !== 'ADMIN') {
      return ApiResponseDto.error('Access denied');
    }

    const result = await this.paymentsService.refundPayment(paymentIntentId, body.amount);
    return ApiResponseDto.success(result, 'Refund processed successfully');
  }
}
