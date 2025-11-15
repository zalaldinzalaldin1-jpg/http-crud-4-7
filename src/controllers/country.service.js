import { getData, setData } from "../helpers/file.js";

class CountryService {
    async create(req, res) {
        try {
            const data = await getData();
            const newCountry = {
                id: data.length + 1,
                ...req.body
            };
            data.push(newCountry);
            await setData(data);
            return res.status(201).json(newCountry)
        } catch (error) {
            return res.status(500).json({
                message: error.message
            })
        }
    }

    async update(req, res) {
        try {
            const id = +req.params.id;
            const data = await getData();
            const index = data.findIndex(el => el.id === id);
            if (index === -1) {
                return res.status(404).json({
                    message: 'Country not found'
                })
            };
            const updatedCountry = {
                ...data[index],
                ...req.body
            };
            data[index] = updatedCountry;
            await setData(data);
            return res.status(200).json(updatedCountry)
        } catch (error) {
            return res.status(500).json({
                message: 'Error on updating country'
            })
        }
    }

    async delete(req, res) {
        try {
            const id = +req.params.id;
            const data = await getData();
            const index = data.findIndex(el => el.id === id);
            if (index === -1) {
                return res.status(404).json({
                    message: 'Country not found'
                })
            };
            data.splice(index, 1);
            await setData(data);
            return res.status(200).json({
                message: 'Country deleted successfully'
            })
        } catch (error) {
            return res.status(500).json({
                message: error.message
            })
        }
    }
}

export default new CountryService();