import type { Bid } from "../types/auction";

export const bidHistorySample: Bid[] = [
    {
        id: 5,
        auction_id: 1,
        user_id: 4,
        amount: 925,
        created_at: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
        user: {
            id: 4,
            name: "David Nguyen",
            email: "david@example.com",
        },
    },
    {
        id: 4,
        auction_id: 1,
        user_id: 3,
        amount: 875,
        created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        user: {
            id: 3,
            name: "Sophia Tran",
            email: "sophia@example.com",
        },
    },
    {
        id: 3,
        auction_id: 1,
        user_id: 2,
        amount: 825,
        created_at: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
        user: {
            id: 2,
            name: "Michael Le",
            email: "michael@example.com",
        },
    },
    {
        id: 2,
        auction_id: 1,
        user_id: 5,
        amount: 775,
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
        user: {
            id: 5,
            name: "Emily Pham",
            email: "emily@example.com",
        },
    },
    {
        id: 1,
        auction_id: 1,
        user_id: 6,
        amount: 725,
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        user: {
            id: 6,
            name: "Kevin Hoang",
            email: "kevin@example.com",
        },
    },
];