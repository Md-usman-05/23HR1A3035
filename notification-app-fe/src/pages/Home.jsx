import { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";

import api from "../api/api";
import Navbar from "../components/Navbar";
import NotificationCard from "../components/NotificationCard";
import Filter from "../components/NotificationFilter";

export default function Home() {

    const [notifications, setNotifications] = useState([]);
    const [filter, setFilter] = useState("");

    const loadNotifications = async (type = "") => {

        try {

            let url = "/notifications";

            if (type !== "") {
                url += `?notification_type=${type}`;
            }

            const response = await api.get(url);

            setNotifications(response.data.notifications);

        } catch (err) {

            console.error(err);

        }

    };

    useEffect(() => {

        loadNotifications();

    }, []);

    const handleFilter = (value) => {

        setFilter(value);

        loadNotifications(value);

    };

    return (

        <>
            <Navbar />

            <Container sx={{ mt: 4 }}>

                <Typography
                    variant="h4"
                    sx={{ mb: 3 }}
                >
                    Student Notifications
                </Typography>

                <Filter
                    value={filter}
                    onChange={handleFilter}
                />

                {

                    notifications.map((item) => (

                        <NotificationCard
                            key={item.ID}
                            notification={item}
                        />

                    ))

                }

            </Container>

        </>

    );

}