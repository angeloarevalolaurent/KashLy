import type { Response, Request } from "express";
import User from "../models/User";
import { checkPassword, hashPassword } from "../utils/auth";
import { generateToken } from "../utils/token";
import { AuthEmail } from "../emails/AuthEmail";
import { generateJWT } from "../utils/jwt";


export class AuthController {

    static createAccount = async (req: Request, res: Response) => {
        const { email,phone ,password } = req.body;

        const normaliedEmail = email ? email.toLowerCase().trim() : null
        const normaliedPhone = phone ? phone.replace(/[\s()-]/g, '').trim()  : null
        try {
           
            if (normaliedEmail) {
                 const userEmailExits = await User.findOne({where:{email: normaliedEmail}})
                if (userEmailExits) {
                    res.status(409).json({ error: "Un usuario con ese email ya está registrado" });
                     return;
                }
            }

            if (normaliedPhone) {
                const userPhoneExits = await User.findOne({where:{phone: normaliedPhone}})
                if (userPhoneExits) {
                    res.status(409).json({ error: "Un usuario con ese numero de telefóno ya está registrado" });
                    return;
                }
            }


            const user = new User({
                name: req.body.name,
                email: normaliedEmail,
                phone: normaliedPhone
            });
            user.password = await hashPassword(password);
            user.token = generateToken();
            await user.save();

            if (user.email) {
                try {
                    await AuthEmail.sendConfirmationEmail({
                        name: user.name,
                        email: user.email,
                        token: user.token,
                    });
                    } catch (emailError) {
                    console.error("No se pudo enviar el correo de confirmación:", emailError);
                }
            }
            // Aquí irá tu envío de confirmación por WhatsApp usando user.phone y user.token

            
            res.status(201).json("Cuenta Creada Correctamente");
        } catch (error) {
            console.error("Detalle del error en createAccount:", error);
            res.status(500).json({ error: "Hubo un error" });
        }
    };

    static confirmAccount = async(req:Request, res: Response) => {
        
        try {
           const {token} = req.body
           const user = await User.findOne({where:{token}})

           if (!user) {
            const error = new Error('Código no válido')
            return res.status(401).json({error: error.message})
           }

           user.confirmed = true
           user.token= null

           await user.save()
           res.json('Cuenta confirmada correctamente')


        } catch (error) {
            console.log(error);
            res.status(500).json({error: 'Hubo un error'})
        }
    }

    static login = async(req:Request, res: Response) => {
        
        const {email, phone, password} = req.body

        const normalizedEmail = email ? email.toLowerCase().trim() : null
        const normalizedPhone = phone ? phone.replace(/[\s()-]/g, '').trim() : null

        try {
            if (!normalizedEmail && !normalizedPhone) {
                const error = new Error('Debes proporcionar un correo electrónico o un número de teléfono')
                return res.status(400).json({ error: error.message })
            }


            const whereClause = normalizedEmail 
                ? {email: normalizedEmail}
                : {phone: normalizedPhone}

            const user = await User.findOne({where: whereClause})
            if (!user) {
                const error = new Error('Usuario no encontrado')
                return res.status(401).json({error: error.message})
            }

            if (!user.confirmed) {
                const error = new Error('La cuenta no ha sido confirmada')
                return res.status(403).json({error: error.message})
            }


            const isPasswordCorrect = await checkPassword(password, user.password)
            if (!isPasswordCorrect) {
                const error = new Error('Password Incorrecto')
                return res.status(401).json({
                    error: error.message
                })
            }

            const token = generateJWT(user.id)
            res.json(token)
        } catch (error) {
            console.error('Detalle del error en login:', error)
             res.status(500).json({ error: 'Hubo un error' })
        }   
    }

    static forgotPassword = async (req: Request, res: Response) => {
        const { email, phone } = req.body

        const normalizedEmail = email ? email.toLowerCase().trim() : null
        const normalizedPhone = phone ? phone.replace(/[\s()-]/g, '').trim() : null

        try {
            if (!normalizedEmail && !normalizedPhone) {
                const error = new Error('Debes proporcionar un correo electrónico o un número de teléfono')
                return res.status(400).json({ error: error.message })
            }

            const whereClause = normalizedEmail
                ? { email: normalizedEmail }
                : { phone: normalizedPhone }

            const user = await User.findOne({ where: whereClause })

            if (!user) {
                const error = new Error('Usuario no encontrado')
                return res.status(404).json({ error: error.message })
            }

            user.token = generateToken()
            await user.save()

            if (normalizedEmail && user.email) {
                try {
                    await AuthEmail.sendPasswordResetToken({
                        email: user.email,
                        name: user.name,
                        token: user.token
                    })
                } catch (emailError) {
                    console.error('No se pudo enviar el correo de restablecimiento:', emailError)
                }
                return res.json('Revisa tu email para instrucciones')
            }

            if (user.phone) {
                try {
                    // Aquí irá tu envío de restablecimiento por WhatsApp usando user.phone y user.token
                } catch (whatsappError) {
                    console.error('No se pudo enviar el WhatsApp de restablecimiento:', whatsappError)
                }
                return res.json('Revisa tu WhatsApp para instrucciones')
            }

            return res.status(400).json({ error: 'No hay un canal de contacto disponible para este usuario' })
        } catch (error) {
            console.error('Detalle del error en forgotPassword:', error)
            return res.status(500).json({ error: 'Hubo un error' })
        }
    }

    static validateToken = async (req: Request, res: Response) => {
        try{
            const {token} = req.body

            const tokenExists = await User.findOne({where:{token}})

            if(!tokenExists){
                const error = new Error('Token no válido')
                return res.status(404).json({error: error.message})
            }

            res.json('Token válido, Define tu nueva constraseña')

        } catch (error) {
            console.error('Detalle del error en validateToken:', error)
             return res.status(500).json({ error: 'Hubo un error' })
        }
    }

    static resetPasswordWithToken = async (req: Request, res: Response) => {
        try {
            const { token } = req.params
            const { password } = req.body

            const user = await User.findOne({where: {token} })

            if (!user) {
                const error = new Error('Token no válido')
                return res.status(404).json({
                    error: error.message
                })
            }

            //Asignar el nuevo password
            user.password = await hashPassword(password)
            user.token = null
            await user.save()

            res.json('Tu contraseña se modificó correctamente')

        } catch (error) {
            res.status(500).json({
                error: 'Error al crear la cuenta'
            })
        }
    }   
    
    static user = async (req: Request, res: Response) => {
         res.json(req.user)
    }

    static updateCurrentUserPassword = async (req: Request, res: Response) => {
    const { current_password, password } = req.body
    const { id } = req.user

    try {
        const user = await User.findByPk(id)
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' })
        }

        const isPasswordCorrect = await checkPassword(current_password, user.password)
        if (!isPasswordCorrect) {
            return res.status(401).json({ error: 'El password actual es incorrecto' })
        }

        user.password = await hashPassword(password)
        await user.save()

        return res.json('El password se modificó correctamente')
    } catch (error) {
        console.error('Detalle del error en updateCurrentUserPassword:', error)
        return res.status(500).json({ error: 'Hubo un error' })
    }
    }

    static checkPassword = async (req: Request, res: Response) => {
        const { password } = req.body
        const { id } = req.user

        try {
            const user = await User.findByPk(id)
            if (!user) {
                return res.status(404).json({ error: 'Usuario no encontrado' })
            }

            const isPasswordCorrect = await checkPassword(password, user.password)
            if (!isPasswordCorrect) {
                return res.status(401).json({ error: 'El password es incorrecto' })
            }

            return res.json('Password Correcto')
        } catch (error) {
            console.error('Detalle del error en checkPassword:', error)
            return res.status(500).json({ error: 'Hubo un error' })
        }
    }

     static updateUser = async (req: Request, res: Response) => {
    const { name, email, phone } = req.body

    const normalizedEmail =
        typeof email === 'string' && email.trim()
            ? email.toLowerCase().trim()
            : null

    const normalizedPhone =
        typeof phone === 'string' && phone.trim()
            ? phone.replace(/[\s()-]/g, '').trim()
            : null

    try {
        if (normalizedEmail) {
            const existingEmailUser = await User.findOne({
                where: { email: normalizedEmail },
            })

            if (existingEmailUser && existingEmailUser.id !== req.user.id) {
                const error = new Error('Ese email ya está registrado por otro usuario')
                return res.status(409).json({ error: error.message })
            }
        }

        if (normalizedPhone) {
            const existingPhoneUser = await User.findOne({
                where: { phone: normalizedPhone },
            })

            if (existingPhoneUser && existingPhoneUser.id !== req.user.id) {
                const error = new Error('Ese número de teléfono ya está registrado por otro usuario')
                return res.status(409).json({ error: error.message })
            }
        }

        await User.update(
            {
                name: typeof name === 'string' ? name.trim() : name,
                email: normalizedEmail,
                phone: normalizedPhone,
            },
            {
                where: { id: req.user.id },
            }
        )

        res.json('Perfil actualizado correctamente')
    } catch (error) {
        console.error('Error en updateUser:', error)
        res.status(500).json({ error: 'Hubo un error' })
    }
}
}