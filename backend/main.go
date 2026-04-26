package main

import (
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/mahmoudgad-hub/newapp/backend/handlers"
)

func main() {
	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		AllowCredentials: true,
	}))

	api := r.Group("/api")
	{
		api.GET("/stats", handlers.GetStats)
		api.GET("/revenue", handlers.GetRevenue)
		api.GET("/orders", handlers.GetOrders)
		api.GET("/users", handlers.GetUsers)
		api.GET("/activities", handlers.GetActivities)
	}

	r.Run(":8080")
}
