import User from "../schema/users.schema.js";
import { ApiError } from "../utils/ApiError.js";
import { sucResponse } from "../utils/success-response.js";
import { errorResponse } from "../utils/error-response.js";

class ControllerDB {
    async create(req, res){
        try {
            const { username } = req.body;
            const exists = await User.findOne({ username });
            if (exists){
                throw new ApiError("Username already exists", 489);
            }
            const newUser = await User.create(req.body);
            sucResponse(res, newUser, 201);
        } catch (error) {
            errorResponse(res, error);
        }
    }

    async findAll(_req, res){
        try {
            const users = await User.find();
            sucResponse(res, users);
        } catch (error) {
            errorResponse(res, error);
        }
    }

    async findOne(req, res){
        try {
            const id = req.params.id;
            const user = await User.findById(id);
            if (!user){
                throw new ApiError("User not found", 404);
            }
            sucResponse(res, user);
        } catch (error) {
            errorResponse(res, error);
        }
    }

    async update(req, res){
        try {
            const id = req.params.id;
            const { username } = req.body;
            if (username){
                const exists = await User.findOne({ username });
                if (exists){
                    throw new ApiError("Username already exists", 489);
                }
            }
            const newUser  = await User.findByIdAndUpdate(id, req.body, {new: true});
            sucResponse(res, newUser);
        } catch (error) {
            errorResponse(res, error);
        }
    }

    async delete(req, res){
        try {
            const id = req.params.id;
            await User.findByIdAndDelete(id);
            sucResponse(res, {});
        } catch (error) {
            errorResponse(res, error);
        }
    }
}

export default new ControllerDB();