import {
    Auction,
    AuctionListResponse,
    AuctionQueryParams,
    Bid,
    CreateAuctionRequest,
    PlaceBidRequest,
    UpdateAuctionRequest,
    WatchlistItem,
} from "../types/auction";
import apiClient from "./client";
import { endpoints } from "./endpoints";

type SingleAuctionResponse = {
    message?: string;
    data: Auction;
};

type BidResponse = {
    message?: string;
    bid: Bid;
    auction: Auction;
};

type BidListResponse = {
    data: Bid[];
};

type WatchlistItemResponse = {
    data: WatchlistItem[];
};

type MyAuctionResponse = {
    data: Auction[];
};

type MyBidsResponse = {
    data: Bid[];
};

type MessageResponse = {
    message: string;
};

export const auctionApi = {
    async getAuctions(
        params: AuctionQueryParams = {},
    ): Promise<AuctionListResponse> {
        const response = await apiClient.get<AuctionListResponse>(
            endpoints.auctions.list,
            {
                params,
            },
        );

        return response.data;
    },

    async getLatestAuctions(limit = 10): Promise<Auction[]> {
        const response = await this.getAuctions({
            page: 1,
            limit: limit,
            status: "live",
        });

        return response.data;
    },

    async getEndingSoonAuctions(limit = 10): Promise<Auction[]> {
        const response = await this.getAuctions({
            page: 1,
            limit: limit,
            status: "live",
            ending_soon: true,
        });

        return response.data;
    },

    async getAuctionById(id: number | string): Promise<Auction> {
        const response = await apiClient.get<SingleAuctionResponse>(
            endpoints.auctions.detail(id),
        );
        console.log(response);
        return response.data.data;
    },

    async createAuction(payload: CreateAuctionRequest): Promise<Auction> {
        const response = await apiClient.post<SingleAuctionResponse>(
            endpoints.auctions.create,
            payload,
        );
        console.log(response);
        return response.data.data;
    },

    async updateAuction(
        id: number | string,
        payload: UpdateAuctionRequest,
    ): Promise<Auction> {
        const response = await apiClient.put<SingleAuctionResponse>(
            endpoints.auctions.update(id),
            payload,
        );

        console.log(response);
        return response.data.data;
    },

    async cancelAuction(id: number | string): Promise<MessageResponse> {
        const response = await apiClient.patch<MessageResponse>(
            endpoints.auctions.cancel(id),
        );

        return response.data;
    },

    async placeBid(
        auctionId: number | string,
        payload: PlaceBidRequest,
    ): Promise<BidResponse> {
        const response = await apiClient.post<BidResponse>(
            endpoints.auctions.bids(auctionId),
            payload,
        );

        return response.data;
    },

    async getAuctionBids(auctionId: number | string): Promise<Bid[]> {
        const response = await apiClient.get<BidListResponse>(
            endpoints.auctions.bids(auctionId),
        );

        return response.data.data;
    },
};

