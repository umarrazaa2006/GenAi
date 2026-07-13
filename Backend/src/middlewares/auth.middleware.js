const jwt = require("jsonwebtoken")
const tokenBlackListModel = require("../models/blackListToken.model")

async function authUser(req, res, next) {
    const token = req.cookies.token

    if(!token)
    {
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    const tokenExist = await tokenBlackListModel.findOne({ token })

    if(tokenExist)
    {
        return res.status(401).json({
            message: "Chor dusre ka token use karta hai"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded
        next()
    } catch (err) {
        return res.status(401).json({
            message: "Error In Token"
        })
    }
}

module.exports = { authUser }