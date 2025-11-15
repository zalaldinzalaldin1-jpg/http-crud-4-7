import { getData, setData } from '../helpers/file.js';

class CountryController {
    async findAll(req, res) {
        try {
            const data = await getData();
            return res.status(200).json(data)
        } catch (error) {
            return res.status(500).json({
                message: error.message
            })
        }
    }

    async findOne(req, res) {
        try {
            const id = +req.params.id;
            const data = await getData();
            const country = data.find(el => el.id === id);
            if (!country) {
                res.status(404).json({
                    message: 'Country not found'
                })
            };
            res.status(200).json(country)
        } catch (error) {
            return res.status(500).json({
                message: error.message
            })
        }
    }
}

export default new CountryController();