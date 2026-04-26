package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type Stat struct {
	Title   string  `json:"title"`
	Value   string  `json:"value"`
	Change  float64 `json:"change"`
	Trend   string  `json:"trend"`
	Icon    string  `json:"icon"`
}

type RevenuePoint struct {
	Month   string  `json:"month"`
	Revenue float64 `json:"revenue"`
	Expense float64 `json:"expense"`
}

type Order struct {
	ID       string  `json:"id"`
	Customer string  `json:"customer"`
	Product  string  `json:"product"`
	Amount   float64 `json:"amount"`
	Status   string  `json:"status"`
	Date     string  `json:"date"`
}

type User struct {
	ID     int    `json:"id"`
	Name   string `json:"name"`
	Email  string `json:"email"`
	Role   string `json:"role"`
	Status string `json:"status"`
	Avatar string `json:"avatar"`
}

type Activity struct {
	ID      int    `json:"id"`
	Message string `json:"message"`
	Time    string `json:"time"`
	Type    string `json:"type"`
}

func GetStats(c *gin.Context) {
	stats := []Stat{
		{Title: "Total Revenue", Value: "$48,295", Change: 12.5, Trend: "up", Icon: "revenue"},
		{Title: "Total Orders", Value: "1,842", Change: 8.2, Trend: "up", Icon: "orders"},
		{Title: "Active Users", Value: "3,671", Change: -2.4, Trend: "down", Icon: "users"},
		{Title: "Conversion Rate", Value: "4.7%", Change: 1.1, Trend: "up", Icon: "conversion"},
	}
	c.JSON(http.StatusOK, gin.H{"data": stats})
}

func GetRevenue(c *gin.Context) {
	data := []RevenuePoint{
		{Month: "Jan", Revenue: 32000, Expense: 18000},
		{Month: "Feb", Revenue: 28000, Expense: 15000},
		{Month: "Mar", Revenue: 41000, Expense: 22000},
		{Month: "Apr", Revenue: 37000, Expense: 20000},
		{Month: "May", Revenue: 45000, Expense: 25000},
		{Month: "Jun", Revenue: 52000, Expense: 28000},
		{Month: "Jul", Revenue: 48000, Expense: 24000},
		{Month: "Aug", Revenue: 61000, Expense: 30000},
		{Month: "Sep", Revenue: 55000, Expense: 27000},
		{Month: "Oct", Revenue: 67000, Expense: 32000},
		{Month: "Nov", Revenue: 72000, Expense: 35000},
		{Month: "Dec", Revenue: 80000, Expense: 38000},
	}
	c.JSON(http.StatusOK, gin.H{"data": data})
}

func GetOrders(c *gin.Context) {
	orders := []Order{
		{ID: "#ORD-001", Customer: "Ahmed Hassan", Product: "Pro Plan", Amount: 299.00, Status: "completed", Date: "2026-04-25"},
		{ID: "#ORD-002", Customer: "Sara Mohamed", Product: "Basic Plan", Amount: 99.00, Status: "pending", Date: "2026-04-25"},
		{ID: "#ORD-003", Customer: "Omar Ali", Product: "Enterprise", Amount: 999.00, Status: "completed", Date: "2026-04-24"},
		{ID: "#ORD-004", Customer: "Nour Khaled", Product: "Pro Plan", Amount: 299.00, Status: "cancelled", Date: "2026-04-24"},
		{ID: "#ORD-005", Customer: "Youssef Ibrahim", Product: "Basic Plan", Amount: 99.00, Status: "processing", Date: "2026-04-23"},
		{ID: "#ORD-006", Customer: "Laila Mahmoud", Product: "Enterprise", Amount: 999.00, Status: "completed", Date: "2026-04-23"},
	}
	c.JSON(http.StatusOK, gin.H{"data": orders})
}

func GetUsers(c *gin.Context) {
	users := []User{
		{ID: 1, Name: "Ahmed Hassan", Email: "ahmed@example.com", Role: "Admin", Status: "active", Avatar: "AH"},
		{ID: 2, Name: "Sara Mohamed", Email: "sara@example.com", Role: "Editor", Status: "active", Avatar: "SM"},
		{ID: 3, Name: "Omar Ali", Email: "omar@example.com", Role: "Viewer", Status: "inactive", Avatar: "OA"},
		{ID: 4, Name: "Nour Khaled", Email: "nour@example.com", Role: "Editor", Status: "active", Avatar: "NK"},
		{ID: 5, Name: "Youssef Ibrahim", Email: "youssef@example.com", Role: "Viewer", Status: "active", Avatar: "YI"},
	}
	c.JSON(http.StatusOK, gin.H{"data": users})
}

func GetActivities(c *gin.Context) {
	activities := []Activity{
		{ID: 1, Message: "New order #ORD-001 received from Ahmed Hassan", Time: "2 min ago", Type: "order"},
		{ID: 2, Message: "User Sara Mohamed updated her profile", Time: "15 min ago", Type: "user"},
		{ID: 3, Message: "Payment of $999 received for Enterprise plan", Time: "1 hr ago", Type: "payment"},
		{ID: 4, Message: "New user registered: Youssef Ibrahim", Time: "3 hrs ago", Type: "user"},
		{ID: 5, Message: "Order #ORD-004 was cancelled by Nour Khaled", Time: "5 hrs ago", Type: "order"},
	}
	c.JSON(http.StatusOK, gin.H{"data": activities})
}
