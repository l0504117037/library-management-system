import { Controller, Get, Param, ParseIntPipe, UseGuards, Request, ForbiddenException } from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}



       @UseGuards(AuthGuard('jwt'))
    @Get('me/profile')
    getUserProfile(@Request() req) {
        const userId = req.user.id;
        return this.usersService.getUserProfile(userId);
    }

    
    @UseGuards(AuthGuard('jwt'))
    @Get(':id/borrowed') 
     getBorrowedBooks(@Param('id', ParseIntPipe) id: number, @Request() req) {
const authenticatedUserId = req.user.id;

      if (authenticatedUserId !== id) {
            // אם הם לא זהים, זרוק שגיאת הרשאה
            throw new ForbiddenException("Access Denied: You can only view your own borrowed books.");
        }

        // שלב 3: אם ההרשאה תקינה, קרא לסרוויס עם ה-ID
        return this.usersService.findBorrowedByUser(id);
    }
}


