-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: lostandfound_db
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `item`
--

DROP TABLE IF EXISTS `item`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `item` (
  `item_id` int NOT NULL AUTO_INCREMENT,
  `item_name` varchar(255) NOT NULL,
  `description` text,
  `category` varchar(100) DEFAULT NULL,
  `date_reported` date DEFAULT NULL,
  `status` varchar(50) DEFAULT 'lost',
  `location_id` int DEFAULT NULL,
  `reported_by` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`item_id`),
  KEY `location_id` (`location_id`),
  KEY `reported_by` (`reported_by`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `item`
--

LOCK TABLES `item` WRITE;
/*!40000 ALTER TABLE `item` DISABLE KEYS */;
INSERT INTO `item` VALUES (1,'Cherry Mobile Pro Max','corol pink ngani','CP','2026-03-26','lost',2,'1','2'),(2,'Shoes','Air max 70 shoes','things','2026-04-12','found',1,'User','Main Cafeteria'),(4,'brief','calkev klaym','Things','2026-03-31','found',1,'1','1'),(5,'Laptop','machine to siya','Electronics','2026-04-01','lost',NULL,'Admin User','Campus Library'),(6,'Cap','Chrome harts','Things','2026-04-01','lost',NULL,'User','Campus Library'),(7,'Shoes','Air max 70','Things','2026-04-01','lost',NULL,'User','udok'),(8,'Keyboard','mechanical inplay','things','2026-03-12','lost',NULL,' User','Bench'),(9,'brief','calkev klaym','things','2026-04-01','claimed',NULL,' User','Main Cafeteria'),(10,'signal','internet','Electronics','2026-02-14','lost',NULL,' User','Udok'),(11,'Laptop','machine to sya','Electronics','2026-04-01','found',NULL,' User','Campus Library'),(12,'Pants','Puma ','Clothes','2025-12-05','lost',NULL,'user','Ukayan'),(13,'Keyboard','','','2026-04-01','found',NULL,'User','Main Cafeteria'),(14,'Cellphone','Iphone 17 pro max','things','2026-02-14','lost',NULL,'User','Gymnasium'),(15,'Cellphone','Iphone 17 Pro Max','things','2026-04-01','lost',NULL,'User','Gymnasium'),(16,'Cellphone','Iphone 17 Pro Max','things','2026-04-01','claimed',NULL,'User','Gymnasium'),(17,'Condom','Strawberry','things','2026-01-10','lost',NULL,'User','DJEMSE'),(18,'Trust','Strawberry','things','2026-03-31','found',NULL,'User','DJEMSE'),(19,'Condom','Strawberry','things','2026-04-01','claimed',NULL,'User','DJEMSE');
/*!40000 ALTER TABLE `item` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-08 14:57:06
