import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export interface IFavorite {
    id: string;
    userId: string;
    favoriteUserId: string;
    createdAt: string;
    isActive: boolean;
    favoriteUser?: {
        id: string;
        displayName: string;
        profilePhoto: string;
        role: string;
        department: string;
        shipName: string;
    };
}

export interface IFavoriteAlert {
    id: string;
    userId: string;
    favoriteUserId: string;
    alertType: 'same_ship' | 'same_port' | 'both';
    shipName: string;
    port: string;
    date: string;
    isRead: boolean;
    createdAt: string;
    message: string;
    favoriteUser?: {
        id: string;
        displayName: string;
        profilePhoto: string;
        role: string;
        department: string;
        shipName: string;
    };
}

export interface IFavoritesResponse {
    success: boolean;
    favorites: IFavorite[];
    total: number;
}

export interface IFavoriteAlertsResponse {
    success: boolean;
    alerts: IFavoriteAlert[];
    total: number;
}

export interface IUnreadAlertsCountResponse {
    success: boolean;
    count: number;
}

// Get user's favorites
export const useFavoritesQuery = () => {
    return useQuery({
        queryKey: ['favorites'],
        queryFn: async (): Promise<IFavoritesResponse> => {
            // Mock data until backend endpoints are implemented
            return {
                success: true,
                favorites: [
                    {
                        id: '1',
                        userId: 'user1',
                        favoriteUserId: 'user2',
                        isActive: true,
                        favoriteUser: {
                            id: 'user2',
                            displayName: 'John Doe',
                            profilePhoto: '',
                            role: 'Crew Member',
                            department: 'Entertainment',
                            shipName: 'Royal Caribbean'
                        },
                        createdAt: new Date().toISOString()
                    }
                ],
                total: 1
            };
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: false, // Disable retry for mock data
        enabled: !!localStorage.getItem('token')
    });
};

// Get user's favorite alerts
export const useFavoriteAlertsQuery = () => {
    return useQuery({
        queryKey: ['favorite-alerts'],
        queryFn: async (): Promise<IFavoriteAlertsResponse> => {
            // Mock data until backend endpoints are implemented
            return {
                success: true,
                alerts: [
                    {
                        id: '1',
                        userId: 'user1',
                        favoriteUserId: 'user2',
                        alertType: 'same_ship',
                        shipName: 'Royal Caribbean',
                        port: 'Miami',
                        date: new Date().toISOString(),
                        message: 'John Doe is now on the same ship as you!',
                        isRead: false,
                        createdAt: new Date().toISOString(),
                        favoriteUser: {
                            id: 'user2',
                            displayName: 'John Doe',
                            profilePhoto: '',
                            role: 'Crew Member',
                            department: 'Entertainment',
                            shipName: 'Royal Caribbean'
                        }
                    }
                ],
                total: 1
            };
        },
        staleTime: 2 * 60 * 1000, // 2 minutes
        retry: false, // Disable retry for mock data
        enabled: !!localStorage.getItem('token')
    });
};

// Get unread alerts count
export const useUnreadAlertsCountQuery = () => {
    return useQuery({
        queryKey: ['unread-alerts-count'],
        queryFn: async (): Promise<IUnreadAlertsCountResponse> => {
            // Mock data until backend endpoints are implemented
            return {
                success: true,
                count: 1
            };
        },
        staleTime: 1 * 60 * 1000, // 1 minute
        retry: false, // Disable retry for mock data
        enabled: !!localStorage.getItem('token')
    });
};

// Add favorite
export const useAddFavorite = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: async (favoriteUserId: string) => {
            // Mock implementation until backend endpoints are implemented
            console.log('Mock: Adding favorite for user:', favoriteUserId);
            return {
                success: true,
                message: 'Favorite added successfully',
                favorite: {
                    id: Date.now().toString(),
                    userId: 'current_user',
                    favoriteUserId,
                    createdAt: new Date().toISOString()
                }
            };
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['favorites'] });
        },
        onError: (error: any) => {
            console.error('Add favorite error:', error);
            throw error;
        }
    });
};

// Remove favorite
export const useRemoveFavorite = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: async (favoriteUserId: string) => {
            // Mock implementation until backend endpoints are implemented
            console.log('Mock: Removing favorite for user:', favoriteUserId);
            return {
                success: true,
                message: 'Favorite removed successfully'
            };
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['favorites'] });
            queryClient.invalidateQueries({ queryKey: ['favorite-alerts'] });
        },
        onError: (error: any) => {
            console.error('Remove favorite error:', error);
            throw error;
        }
    });
};

// Mark alert as read
export const useMarkAlertAsRead = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: async (alertId: string) => {
            // Mock implementation until backend endpoints are implemented
            console.log('Mock: Marking alert as read:', alertId);
            return {
                success: true,
                message: 'Alert marked as read'
            };
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['favorite-alerts'] });
            queryClient.invalidateQueries({ queryKey: ['unread-alerts-count'] });
        },
        onError: (error: any) => {
            console.error('Mark alert as read error:', error);
            throw error;
        }
    });
};

// Check if user is favorite
export const useIsFavorite = (userId: string) => {
    return useQuery<{ success: boolean; isFavorite: boolean }>({
        queryKey: ['is-favorite', userId],
        queryFn: async () => {
            // Mock implementation until backend endpoints are implemented
            console.log('Mock: Checking if user is favorite:', userId);
            return {
                success: true,
                isFavorite: false // Default to false for testing
            };
        },
        enabled: !!userId && !!localStorage.getItem('token'),
        staleTime: 5 * 60 * 1000,
        retry: false // Disable retry for mock data
    });
};
