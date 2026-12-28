class ApiResponse {

    static ok(res, data, message = 'Success') {
        return res.status(200).json({
            status: 'success',
            message,
            data
        });
    }

    static created(res, data, message = 'Resource created successfully') {
        return res.status(201).json({
            status: 'success',
            success: true,
            message,
            data
        });
    }

    static noContent(res, message = 'No content to return') {
        return res.status(204).json({
            status: 'success',
            message
        });
    }
}


export default ApiResponse;