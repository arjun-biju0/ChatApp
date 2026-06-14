import type { Request, Response } from "express";
import prisma from "../config/db.config.js";
import { title } from "process";
class ChatGroupController{
    static async index(req: Request, res: Response){
        try {
            const user=req.user;
            const data=await prisma.chatGroup.findMany({
                where:{
                    user_id:user?.id,

                },
                orderBy:{
                    created_at:"desc"
                }
            });
            return res.json({message: "Chat groups fetched! Success!!",data})
        }
        catch(error){

        }
    }
    static async show(req: Request, res: Response){
        try {
            const {id}=req.params
            const data:any=await prisma.chatGroup.findUnique({
                where:{
                    id:id

                }
            })
            return res.json({message: "Chat group fetched! Success!!",data})
        }
        catch(error){
             console.error("SHOW ERROR:", error);

            return res.status(500).json({
                message: "Internal Server Error"
            });
        }
    }
    static async store(req: Request, res: Response){
        try {
            const body=req.body;
            const user=req.user;
            await prisma.chatGroup.create({
                data:{
                    title:body.title,
                    passcode:body.passcode,
                    user_id:user?.id
                }
            })
            return res.json({message: "Chat group created! Success!!"})
        }
        catch(error){

        }
    }
    static async update(req: Request, res: Response) {
        try {
        const { id } = req.params;
        const body = req.body;
        if (id) {
            await prisma.chatGroup.update({
            data: {
                title:body.title,
                passcode:body.passcode
            },
            where: {
                id: id,
            },
            });
            return res.json({ message: "Group updated successfully!" });
        }

        return res.status(404).json({ message: "No groups found" });
        } catch (error) {
        return res
            .status(500)
            .json({ message: "Something went wrong.please try again!" });
        }
    }
    static async destroy(req: Request, res: Response) {
        try {
        const { id } = req.params;
        await prisma.chatGroup.delete({
            where: {
            id: id,
            },
        });
        return res.json({ message: "Chat Deleted successfully!" });
        } catch (error) {
        return res
            .status(500)
            .json({ message: "Something went wrong.please try again!" });
        }
    }
}

export default ChatGroupController