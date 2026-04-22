import {body,param,query} from 'express-validator';

export const productValidation = [
    param('id').isMongoId().withMessage('Product id must be a valid MongoDB id'),


];
export const listProductValidator = [
query('page').optional().isInt({min:1}).withMessage('page must be a positive intenger'),
query('limit').optional().isInt({min:1,max:100}),
withMessage('Limit must be between 1 and 100'),
query('search').optional()


];

