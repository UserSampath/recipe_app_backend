import userRepo from "../repositories/user.repo.js";
import bcrypt from "bcrypt";
import validator from "validator";
import jwt from 'jsonwebtoken';

const userService = {

  validatorEmail: (email) => {
    return validator.isEmail(email);
  },
  passwordValidator: (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,30}$/;
    return passwordRegex.test(password);
  },
  registerUser: async ({email, password, firstName, lastName}) => {
    try {
      const existingUser = await userRepo.getUserByEmail(email);
      if (existingUser) {
        return {
          status: false,
          message: 'User with this email already exists!'
        };
      }

      if (!userService.validatorEmail(email)) {
        return {
          status: false,
          message: "Email is invalid!"
        };
      }

      if (!userService.passwordValidator(password)) {
        return {
          status: false,
          message: "Password must contain a number, lowercase letter, uppercase letter, special character, and be at least 6 characters long!"
        };
      }

      const result = await userRepo.registerUser({email, password, firstName, lastName});
      if (result) {
        const user = await userRepo.getUserByEmail(email);
        const token = jwt.sign(
          { userId: user.id },
          process.env.SECRET,
          { expiresIn: 259200 }
        );
        return {
          status: true,
          message: 'User registered successfully',
          token: token
        };
      }

    } catch (error) {
      throw error;
    }
  },


  //user login
  userLogin: async ({email, password}) => {
    try {
      const user = await userRepo.getUserByEmailForLogin(email);
      if (!user) {
        return {
          status: false,
          message: 'User data not found!',
        };
      }

      const passwordMatch = await bcrypt.compare(password, user.password);

      if (!passwordMatch) {
        return {
          status: false,
          message: 'Incorrect password!',
        };
      } else {
        if (user) {
          const token = jwt.sign(
            { userId: user.id },
            process.env.SECRET,
            { expiresIn: 259200 }
          )


          return {
            status: true,
            message: 'Login Successfully!',
            result: {
              token: token,
              email: user.email,
              firstName: user.firstName,
              lastName: user.lastName
            }
          };
        } else {
          return {
            status: false,
            message: 'Token generate error',
          }
        }

      }
    } catch (error) {
      throw error;
    }
  },

  getUserById: async (userId) => {
    try {
      const user = await userRepo.getUserById(userId);
      return user;
    } catch (error) {
      throw error;
    }
  },

  
}

export default userService;
