const {
    fetchNotifications,
    fetchPriorityNotifications
} = require("../services/notificationService");

exports.getNotifications = async (req, res) => {

    try {

        const data = await fetchNotifications(req.query);

        res.status(200).json(data);

    } catch (err) {

        console.error(err.response?.data || err.message);

        res.status(err.response?.status || 500).json({
            success: false,
            message: err.response?.data?.message || err.message
        });

    }

};

exports.getPriorityNotifications = async (req, res) => {

    try {

        const data = await fetchPriorityNotifications(req.query);

        res.status(200).json(data);

    } catch (err) {

        console.error(err.response?.data || err.message);

        res.status(err.response?.status || 500).json({
            success: false,
            message: err.response?.data?.message || err.message
        });

    }

};