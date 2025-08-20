import userService from "../services/user.services.js";


const opts ={
    overwrite: true,
    invalidate: true,
    resource_type:"auto",
}




const userController = {

  registerUser: async (req, res) => {
    try {
        const { email, password, firstName, lastName } = req.body;

        const result = await userService.registerUser({email, password, firstName, lastName});

        if (result.status) {
            res.status(200).json({
                response_code: 200,
                success: true,
                message: result.message,
                user: { firstName, lastName, email},
                token: result.token
            });
        } else {
            res.status(400).json({
                response_code: 400,
                success: false,
                message: result.message
            });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({
            response_code: 500,
            error: error,
            success: false,
            message: 'Error occurred while registering user'
        });
    }
},

  userLogin: async (req, res) => {
    const { email, password  } = req.body;
    try {
      const result = await userService.userLogin({email, password});
      res.status(200).json({
        response_code: 200,
        result
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        response_code: 500,
        error: 'Error occurred'
      });
    }
  },


  getUserById: async (req, res) => {
    const userId = req.params.id;
    try {
      const user = await userService.getUserById(userId);
      if (!user) {
        res.status(404).json({ response_code: 404, success: false, message: 'User not found' });
        return;
      }
      res.status(200).json({
        response_code: 200,
        success: true, user
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        response_code: 500,
        success: false, message: 'Error occurred while fetching user'
      });
    }
  },
}

export default userController;