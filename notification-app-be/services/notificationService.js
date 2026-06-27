const axios = require("axios");

const BASE_URL = "http://4.224.186.213/evaluation-service/notifications";

async function fetchNotifications(query) {
    const response = await axios.get(BASE_URL, {
        headers: {
            Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
        },
        params: {
            limit: query.limit || 10,
            page: query.page || 1,
            notification_type: query.notification_type || ""
        }
    });

    return response.data;
}

async function fetchPriorityNotifications(query) {

    const data = await fetchNotifications(query);

    const notifications = data.notifications || [];

    const priorityMap = {
        Placement: 3,
        Result: 2,
        Event: 1
    };

    notifications.sort((a, b) => {
        return (priorityMap[b.Type] || 0) - (priorityMap[a.Type] || 0);
    });

    return {
        notifications: notifications.slice(0, Number(query.n) || 5)
    };
}

module.exports = {
    fetchNotifications,
    fetchPriorityNotifications
};