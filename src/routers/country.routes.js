import { Router } from 'express';
import countryController from '../controllers/country.controller.js';
import countryService from '../controllers/country.service.js';

const router = Router();

router.get('/', countryController.findAll);
router.get('/:id', countryController.findOne);
router.post('/', countryService.create);
router.put('/:id', countryService.update);
router.delete('/:id', countryService.delete);

export { router };