
function successResponse(res, message, data = null, statusCode = 200) {
    return res.status(statusCode).json({
        status: "success",
        message,
        data
    });
}

function errorResponse(res, message, statusCode = 500) {
    return res.status(statusCode).json({
        status: "error",
        message
    });
}

module.exports = {
    successResponse,
    errorResponse
};
