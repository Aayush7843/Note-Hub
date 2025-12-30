"use client"

import { useState } from "react"
import {
  Heart,
  Lightbulb,
  HelpCircle,
  MessageCircle,
  Share2,
  Repeat2,
  Send,
  ImageIcon,
  Smile,
  TrendingUp,
  Award,
  Briefcase,
  Users,
  GraduationCap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar } from "@/components/ui/avatar"
import { BottomNav } from "@/components/bottom-nav"

interface Post {
  id: string
  author: {
    name: string
    avatar: string
    college: string
    verified: boolean
  }
  content: string
  image?: string
  timestamp: string
  reactions: {
    like: number
    helpful: number
    confused: number
  }
  comments: number
  shares: number
  reposts: number
  userReaction?: "like" | "helpful" | "confused"
}

export default function FeedPage() {
  const [activeTab, setActiveTab] = useState<"trending" | "jobs" | "following" | "certifications">("trending")
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [postContent, setPostContent] = useState("")
  const [selectedPost, setSelectedPost] = useState<string | null>(null)
  const [commentText, setCommentText] = useState("")

  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      author: {
        name: "Priya Sharma",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
        college: "IIT Delhi",
        verified: true,
      },
      content:
        "Just finished my Data Structures notes on Binary Trees! The key insight is understanding the recursive nature. Who else finds recursion beautiful? 🌳",
      image: "/handwritten-notes-data-structures.jpg",
      timestamp: "2 hours ago",
      reactions: { like: 124, helpful: 89, confused: 5 },
      comments: 23,
      shares: 12,
      reposts: 8,
    },
    {
      id: "2",
      author: {
        name: "Rahul Verma",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face",
        college: "Delhi University",
        verified: false,
      },
      content:
        "🎯 Achievement Unlocked! Completed 30-day study streak. The secret? Breaking down topics into 25-min Pomodoro sessions. Consistency > Intensity!",
      timestamp: "4 hours ago",
      reactions: { like: 256, helpful: 142, confused: 2 },
      comments: 45,
      shares: 34,
      reposts: 18,
    },
    {
      id: "3",
      author: {
        name: "Ananya Patel",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face",
        college: "NIT Trichy",
        verified: true,
      },
      content:
        "Can someone explain the difference between Process and Thread in OS? I keep getting confused with context switching 😅",
      timestamp: "6 hours ago",
      reactions: { like: 45, helpful: 23, confused: 67 },
      comments: 34,
      shares: 5,
      reposts: 2,
    },
  ])

  const [trendingPosts, setTrendingPosts] = useState<Post[]>([
    {
      id: "trending-1",
      author: {
        name: "Arjun Singh",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
        college: "IIT Bombay",
        verified: true,
      },
      content:
        "🚀 HOT TOPIC: Machine Learning is taking over! Just uploaded comprehensive notes on Neural Networks. 🔥\n\nWhat's covered:\n• Neural Network Architecture\n• Backpropagation Algorithm\n• Activation Functions\n• Loss Functions & Optimization\n• Real-world applications\n\n📈 500+ downloads in 24 hours!\n💡 Pro tip: Focus on understanding the math behind NN, not just the code.\n\nDM for the PDF link! #ML #NeuralNetworks #DeepLearning",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=200&fit=crop&crop=center",
      timestamp: "1 hour ago",
      reactions: { like: 342, helpful: 198, confused: 12 },
      comments: 67,
      shares: 45,
      reposts: 23,
    },
    {
      id: "trending-2",
      author: {
        name: "Sneha Patel",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
        college: "BITS Pilani",
        verified: true,
      },
      content:
        "Breaking: Organic Chemistry made EASY! 📚✨\n\nMy new study method reduced confusion by 80% for my classmates!\n\n🎯 Key Techniques:\n• Reaction mechanisms visualization\n• Functional group priority\n• Spectroscopy problem-solving\n• Named reactions shortcuts\n\n📊 Results:\n• Average grade improvement: +15%\n• Time saved: 40%\n• Confidence level: Through the roof! 🚀\n\nDM for the complete study guide (FREE for first 50 people!)\n\n#OrganicChemistry #StudyTips #IITJEE",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=200&fit=crop&crop=center",
      timestamp: "3 hours ago",
      reactions: { like: 289, helpful: 156, confused: 8 },
      comments: 52,
      shares: 38,
      reposts: 19,
    },
    {
      id: "trending-3",
      author: {
        name: "Rahul Kumar",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
        college: "IIT Delhi",
        verified: false,
      },
      content:
        "🎯 System Design Interview Prep - Complete Guide\n\nCracking system design interviews is an art! Here's my comprehensive guide:\n\n🏗️ Architecture Patterns:\n• Monolithic vs Microservices\n• Load Balancing strategies\n• Database sharding\n• Caching layers\n• CDN & Edge computing\n\n📈 Scaling Techniques:\n• Horizontal vs Vertical scaling\n• Database optimization\n• Message queues\n• Circuit breakers\n\n🛠️ Tools & Technologies:\n• Docker & Kubernetes\n• Redis & MongoDB\n• Kafka & RabbitMQ\n• AWS/Azure services\n\n💡 Pro tip: Always start with requirements gathering!\n\nFull guide in comments 👇 #SystemDesign #InterviewPrep #SoftwareEngineering",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop&crop=center",
      timestamp: "5 hours ago",
      reactions: { like: 412, helpful: 267, confused: 15 },
      comments: 89,
      shares: 67,
      reposts: 34,
    },
  ])

  const [jobPosts, setJobPosts] = useState<Post[]>([
    {
      id: "job-1",
      author: {
        name: "Google India",
        avatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=40&h=40&fit=crop&crop=face",
        college: "Tech Company",
        verified: true,
      },
      content:
        "🎯 Software Engineering Intern - Summer 2025\n\nWe're looking for passionate students to join our team!\n\n📍 Location: Bangalore, Karnataka (Hybrid)\n💰 Stipend: ₹2,50,000 for 3 months\n⏰ Duration: May - July 2025\n\nRequirements:\n• Strong coding skills (Python/Java/C++/Go)\n• Knowledge of Data Structures & Algorithms\n• CGPA 8.0+ in CSE/IT/ECE\n• Experience with competitive programming preferred\n\nApply by: Jan 15, 2025\n\n#Internship #Google #SWE #Bangalore",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop&crop=center",
      timestamp: "5 hours ago",
      reactions: { like: 156, helpful: 89, confused: 3 },
      comments: 34,
      shares: 67,
      reposts: 12,
    },
    {
      id: "job-2",
      author: {
        name: "Microsoft",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
        college: "Tech Company",
        verified: true,
      },
      content:
        "💼 Research Intern - AI/ML Research\n\nWorking on cutting-edge AI research with our Azure AI team.\n\n📍 Location: Hyderabad, Telangana (Remote possible)\n💰 Stipend: ₹80,000/month\n⏰ Duration: 6 months\n🏆 What we offer:\n• Research paper co-authorship\n• Letter of recommendation\n• Full-time offer possibility\n• Access to Azure credits\n\nRequirements:\n• Strong ML background\n• Python, TensorFlow/PyTorch\n• Research experience preferred\n\nApply: microsoft.careers/intern2025",
      image: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=400&h=200&fit=crop&crop=center",
      timestamp: "8 hours ago",
      reactions: { like: 203, helpful: 134, confused: 7 },
      comments: 45,
      shares: 89,
      reposts: 28,
    },
    {
      id: "job-3",
      author: {
        name: "Amazon India",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
        college: "E-commerce Giant",
        verified: true,
      },
      content:
        "🚀 Software Development Engineer Intern\n\nJoin our AWS team and build scalable cloud solutions!\n\n📍 Location: Chennai, Tamil Nadu (On-site)\n💰 Stipend: ₹1,80,000 for 3 months\n⏰ Duration: June - August 2025\n\nRequirements:\n• B.Tech/M.Tech in CSE/IT\n• Strong problem-solving skills\n• Knowledge of AWS services\n• CGPA 7.5+\n\nBenefits:\n• Free AWS certification\n• Mentorship from senior engineers\n• Performance bonus\n\nApply by: Feb 1, 2025",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=400&h=200&fit=crop&crop=center",
      timestamp: "12 hours ago",
      reactions: { like: 178, helpful: 92, confused: 5 },
      comments: 38,
      shares: 56,
      reposts: 19,
    },
    {
      id: "job-4",
      author: {
        name: "Flipkart",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
        college: "E-commerce Company",
        verified: true,
      },
      content:
        "💻 Backend Developer Intern\n\nBuild robust backend systems for millions of users!\n\n📍 Location: Bangalore, Karnataka (Hybrid)\n💰 Stipend: ₹45,000/month\n⏰ Duration: 4 months\n\nTech Stack:\n• Java/Spring Boot\n• MySQL/Redis\n• Microservices\n• Docker/Kubernetes\n\nRequirements:\n• Good understanding of OOP\n• Database design experience\n• REST API development\n\nApply: flipkart.careers/intern2025",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center",
      timestamp: "1 day ago",
      reactions: { like: 145, helpful: 78, confused: 12 },
      comments: 29,
      shares: 43,
      reposts: 15,
    },
    {
      id: "job-5",
      author: {
        name: "Paytm",
        avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=40&h=40&fit=crop&crop=face",
        college: "FinTech Company",
        verified: true,
      },
      content:
        "📱 Mobile App Developer Intern\n\nCreate amazing user experiences for India's largest payment app!\n\n📍 Location: Noida, UP (Remote friendly)\n💰 Stipend: ₹35,000/month\n⏰ Duration: 3-6 months\n\nRequirements:\n• Flutter/React Native experience\n• UI/UX design sense\n• Firebase integration\n• Git version control\n\nWhat you'll learn:\n• Cross-platform development\n• Payment gateway integration\n• App store deployment\n\nApply: paytm.careers/internships",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop&crop=center",
      timestamp: "1 day ago",
      reactions: { like: 167, helpful: 95, confused: 8 },
      comments: 41,
      shares: 62,
      reposts: 22,
    },
  ])

  const [followingPosts, setFollowingPosts] = useState<Post[]>([
    {
      id: "following-1",
      author: {
        name: "Rahul Kumar",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
        college: "IIT Delhi",
        verified: false,
      },
      content:
        "Just aced my Database Systems exam! 🎉\n\nThe key was understanding normalization forms properly. Thanks to everyone who helped with the doubts!\n\n📚 What helped me:\n• ER diagrams practice\n• SQL query optimization\n• ACID properties deep dive\n• Indexing strategies\n\n🙏 Special thanks to @PriyaSharma for the amazing notes and @ArjunSingh for the doubt clearing session.\n\nNext up: Computer Networks! 📡\n\n#DatabaseSystems #ExamSuccess #IITDelhi",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop&crop=center",
      timestamp: "2 hours ago",
      reactions: { like: 45, helpful: 23, confused: 2 },
      comments: 12,
      shares: 8,
      reposts: 3,
    },
    {
      id: "following-2",
      author: {
        name: "Priya Sharma",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
        college: "IIT Delhi",
        verified: true,
      },
      content:
        "Starting my Algorithms revision today! 💪\n\nAnyone else preparing for placements? Let's share study resources!\n\n📋 My revision plan:\n• Week 1: Sorting & Searching algorithms\n• Week 2: Dynamic Programming\n• Week 3: Graph algorithms\n• Week 4: Advanced topics & practice\n\n🎯 Target: Solve 200+ LeetCode problems\n📊 Current progress: 45/200\n\nResources I'm using:\n• CLRS textbook\n• GeeksforGeeks\n• LeetCode premium\n• InterviewBit\n\nDM me if you want to form a study group! 👥\n\n#Algorithms #PlacementPrep #CodingInterview",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center",
      timestamp: "4 hours ago",
      reactions: { like: 67, helpful: 34, confused: 5 },
      comments: 23,
      shares: 15,
      reposts: 7,
    },
    {
      id: "following-3",
      author: {
        name: "Ananya Patel",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face",
        college: "NIT Trichy",
        verified: true,
      },
      content:
        "Finally understood Operating Systems concepts! 🤯\n\nThe deadlock chapter was killing me, but now it's crystal clear!\n\n💡 Key takeaways:\n• Deadlock prevention vs avoidance vs detection\n• Banker's algorithm implementation\n• Resource allocation graphs\n• Semaphores vs monitors\n\n📖 Resources that helped:\n• Galvin's OS book\n• MIT OCW lectures\n• GeeksforGeeks articles\n• YouTube: NPTEL OS course\n\nTeaching others is the best way to learn! 📝\n\n#OperatingSystems #Deadlock #ComputerScience",
      image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=200&fit=crop&crop=center",
      timestamp: "6 hours ago",
      reactions: { like: 89, helpful: 56, confused: 3 },
      comments: 31,
      shares: 22,
      reposts: 11,
    },
  ])

  const [certificationPosts, setCertificationPosts] = useState<Post[]>([
    {
      id: "cert-1",
      author: {
        name: "AWS Educate",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face",
        college: "Certification Platform",
        verified: true,
      },
      content:
        "🎉 Congratulations to our latest AWS Certified Cloud Practitioner!\n\n🏆 Top Performers:\n• Arjun Singh (IIT Bombay) - 95% score\n• Sneha Patel (BITS Pilani) - 92% score\n• Rahul Kumar (IIT Delhi) - 94% score\n• Priya Sharma (NIT Trichy) - 91% score\n\nThese students get:\n✅ Free AWS Certified Solutions Architect exam\n✅ AWS credits worth $500\n✅ Priority internship referrals\n✅ Certificate of excellence\n\nKeep learning, keep growing! ☁️\n\n#AWSCertified #CloudComputing #CareerGrowth",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop&crop=center",
      timestamp: "6 hours ago",
      reactions: { like: 178, helpful: 89, confused: 1 },
      comments: 23,
      shares: 45,
      reposts: 12,
    },
    {
      id: "cert-2",
      author: {
        name: "Google Cloud",
        avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=40&h=40&fit=crop&crop=face",
        college: "Certification Platform",
        verified: true,
      },
      content:
        "🚀 New Certification Alert!\n\nGoogle Cloud Professional Cloud Architect certification now available for students.\n\n🎯 What you get:\n• Free exam voucher for top performers\n• Industry-recognized certification\n• Career advancement opportunities\n• Access to Google Cloud resources\n• Networking with cloud experts\n\n📊 Success Rate: 87% for our students\n💼 Average Salary Increase: 35%\n\n📋 Prerequisites:\n• Basic cloud computing knowledge\n• 6 months GCP experience (can be lab-based)\n• Understanding of networking & security\n\nStart your journey today! 📜\n\n#GoogleCloud #CloudArchitect #Certification",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=200&fit=crop&crop=center",
      timestamp: "12 hours ago",
      reactions: { like: 234, helpful: 145, confused: 8 },
      comments: 56,
      shares: 78,
      reposts: 34,
    },
    {
      id: "cert-3",
      author: {
        name: "Microsoft Learn",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
        college: "Certification Platform",
        verified: true,
      },
      content:
        "🎓 Microsoft Azure Fundamentals Certification Success!\n\nCongratulations to 150+ students who passed this month!\n\n📈 Statistics:\n• Average Score: 88%\n• Pass Rate: 92%\n• Top College: IIT Delhi (45 students)\n\n🏅 Special Achievements:\n• Perfect Score (100%): 3 students\n• Fastest Completion: 2 weeks\n• Most Improved: +45% score increase\n\n🎁 Rewards for top performers:\n• Microsoft Azure certification voucher\n• LinkedIn profile badge\n• Internship opportunities\n• Azure credits worth $300\n\nNext batch starts Jan 15th! 🚀\n\n#MicrosoftAzure #AzureFundamentals #CloudSkills",
      image: "https://images.unsplash.com/photo-1551808525-51a94da548ce?w=400&h=200&fit=crop&crop=center",
      timestamp: "1 day ago",
      reactions: { like: 198, helpful: 112, confused: 4 },
      comments: 42,
      shares: 67,
      reposts: 28,
    },
    {
      id: "cert-4",
      author: {
        name: "Oracle",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
        college: "Database Company",
        verified: true,
      },
      content:
        "🗄️ Oracle Database Administrator Certification\n\nNew batch announcement for 2025!\n\n💡 Why Oracle DBA?\n• Highest paying database certification\n• 100% job guarantee for certified students\n• Average salary: ₹12-18 LPA\n• 95% placement rate\n\n📚 Course Includes:\n• Oracle 19c/21c database administration\n• Performance tuning & optimization\n• Backup & recovery strategies\n• Cloud migration (OCI)\n• Real-world projects\n\n⏰ Duration: 4 months\n💰 Course Fee: ₹25,000 (with placement)\n🎯 Prerequisites: SQL knowledge\n\nLimited seats available! Apply now.\n\n#OracleDBA #Database #Certification",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center",
      timestamp: "2 days ago",
      reactions: { like: 156, helpful: 98, confused: 12 },
      comments: 35,
      shares: 52,
      reposts: 19,
    },
    {
      id: "cert-5",
      author: {
        name: "Cisco Networking Academy",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
        college: "Networking Company",
        verified: true,
      },
      content:
        "🌐 CCNA Certification Program\n\nMaster networking fundamentals and advance your career!\n\n📊 Program Highlights:\n• 6-month comprehensive training\n• Hands-on lab experience\n• Industry expert mentors\n• 94% certification pass rate\n\n🎯 Career Opportunities:\n• Network Engineer: ₹6-12 LPA\n• System Administrator: ₹5-10 LPA\n• Cloud Network Specialist: ₹8-15 LPA\n\n📋 What you'll learn:\n• Network fundamentals\n• Routing & switching\n• Network security\n• Wireless networking\n• Network automation\n\n💼 Placement Support:\n• Resume building\n• Interview preparation\n• Company referrals\n• Job guarantee\n\nBatch starting Feb 1st! 🎓\n\n#CCNA #Networking #Cisco",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=200&fit=crop&crop=center",
      timestamp: "3 days ago",
      reactions: { like: 189, helpful: 134, confused: 6 },
      comments: 48,
      shares: 73,
      reposts: 31,
    },
  ])

  const getCurrentPosts = () => {
    switch (activeTab) {
      case "trending":
        return trendingPosts
      case "jobs":
        return jobPosts
      case "following":
        return followingPosts
      case "certifications":
        return certificationPosts
      default:
        return posts
    }
  }

  const handleReaction = (postId: string, reaction: "like" | "helpful" | "confused") => {
    const updatePostReactions = (posts: Post[]) => {
      return posts.map((post) => {
        if (post.id === postId) {
          const newReactions = { ...post.reactions }
          if (post.userReaction === reaction) {
            newReactions[reaction]--
            return { ...post, reactions: newReactions, userReaction: undefined }
          } else {
            if (post.userReaction) {
              newReactions[post.userReaction]--
            }
            newReactions[reaction]++
            return { ...post, reactions: newReactions, userReaction: reaction }
          }
        }
        return post
      })
    }

    // Update the appropriate state based on active tab
    switch (activeTab) {
      case "trending":
        setTrendingPosts(updatePostReactions(trendingPosts))
        break
      case "jobs":
        setJobPosts(updatePostReactions(jobPosts))
        break
      case "following":
        setFollowingPosts(updatePostReactions(followingPosts))
        break
      case "certifications":
        setCertificationPosts(updatePostReactions(certificationPosts))
        break
      default:
        setPosts(updatePostReactions(posts))
    }
  }

  const handleRepost = (postId: string) => {
    const updatePostReposts = (posts: Post[]) => {
      return posts.map((post) => {
        if (post.id === postId) {
          return { ...post, reposts: post.reposts + 1 }
        }
        return post
      })
    }

    switch (activeTab) {
      case "trending":
        setTrendingPosts(updatePostReposts(trendingPosts))
        break
      case "jobs":
        setJobPosts(updatePostReposts(jobPosts))
        break
      case "following":
        setFollowingPosts(updatePostReposts(followingPosts))
        break
      case "certifications":
        setCertificationPosts(updatePostReposts(certificationPosts))
        break
      default:
        setPosts(updatePostReposts(posts))
    }
  }

  const handleShare = (postId: string) => {
    const updatePostShares = (posts: Post[]) => {
      return posts.map((post) => {
        if (post.id === postId) {
          return { ...post, shares: post.shares + 1 }
        }
        return post
      })
    }

    switch (activeTab) {
      case "trending":
        setTrendingPosts(updatePostShares(trendingPosts))
        break
      case "jobs":
        setJobPosts(updatePostShares(jobPosts))
        break
      case "following":
        setFollowingPosts(updatePostShares(followingPosts))
        break
      case "certifications":
        setCertificationPosts(updatePostShares(certificationPosts))
        break
      default:
        setPosts(updatePostShares(posts))
    }
  }

  const handleAddComment = (postId: string) => {
    if (commentText.trim()) {
      const updatePostComments = (posts: Post[]) => {
        return posts.map((post) => {
          if (post.id === postId) {
            return { ...post, comments: post.comments + 1 }
          }
          return post
        })
      }

      switch (activeTab) {
        case "trending":
          setTrendingPosts(updatePostComments(trendingPosts))
          break
        case "jobs":
          setJobPosts(updatePostComments(jobPosts))
          break
        case "following":
          setFollowingPosts(updatePostComments(followingPosts))
          break
        case "certifications":
          setCertificationPosts(updatePostComments(certificationPosts))
          break
        default:
          setPosts(updatePostComments(posts))
      }

      setCommentText("")
      setSelectedPost(null)
    }
  }

  const handleCreatePost = () => {
    if (postContent.trim() && activeTab === "following") {
      const newPost: Post = {
        id: Date.now().toString(),
        author: {
          name: "You",
          avatar: "/abstract-geometric-shapes.png",
          college: "Your College",
          verified: false,
        },
        content: postContent,
        timestamp: "Just now",
        reactions: { like: 0, helpful: 0, confused: 0 },
        comments: 0,
        shares: 0,
        reposts: 0,
      }
      setPosts([newPost, ...posts])
      setPostContent("")
      setShowCreatePost(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Feeds
            </h1>
            {activeTab === "following" && (
              <Button
                onClick={() => setShowCreatePost(!showCreatePost)}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-soft"
              >
                Create Post
              </Button>
            )}
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setActiveTab("trending")}
              className={`py-3 px-4 rounded-xl font-medium transition-smooth flex items-center justify-center gap-2 ${
                activeTab === "trending"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-soft"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Trending
            </button>
            <button
              onClick={() => setActiveTab("jobs")}
              className={`py-3 px-4 rounded-xl font-medium transition-smooth flex items-center justify-center gap-2 ${
                activeTab === "jobs"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-soft"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Jobs
            </button>
            <button
              onClick={() => setActiveTab("following")}
              className={`py-3 px-4 rounded-xl font-medium transition-smooth flex items-center justify-center gap-2 ${
                activeTab === "following"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-soft"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Users className="w-4 h-4" />
              Following
            </button>
            <button
              onClick={() => setActiveTab("certifications")}
              className={`py-3 px-4 rounded-xl font-medium transition-smooth flex items-center justify-center gap-2 ${
                activeTab === "certifications"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-soft"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Certifications
            </button>
          </div>
        </div>
      </div>

      {/* Create Post Section */}
      {showCreatePost && activeTab === "following" && (
        <div className="max-w-2xl mx-auto px-4 mt-4">
          <div className="bg-white rounded-2xl shadow-card p-4 border border-slate-200">
            <Textarea
              placeholder="Share your study thoughts, achievements, or ask questions..."
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              className="min-h-[100px] border-slate-200 focus:ring-2 focus:ring-indigo-500 resize-none"
            />
            <div className="flex items-center justify-between mt-3">
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <ImageIcon className="w-4 h-4" />
                  Image
                </Button>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Smile className="w-4 h-4" />
                  Emoji
                </Button>
              </div>
              <Button
                onClick={handleCreatePost}
                disabled={!postContent.trim()}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
              >
                Post
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Posts Feed */}
      <div className="max-w-2xl mx-auto px-4 mt-4 space-y-4">
        {getCurrentPosts().map((post, index) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden transition-smooth hover:shadow-lg"
            style={{
              animation: `slideUp 0.5s ease-out ${index * 0.1}s both`,
            }}
          >
            {/* Post Header */}
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <Avatar className="w-12 h-12 rounded-full border-2 border-indigo-200">
                    <img
                      src={post.author.avatar || "/placeholder.svg"}
                      alt={post.author.name}
                      className="w-full h-full object-cover"
                    />
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-slate-900">{post.author.name}</h3>
                      {post.author.verified && <Award className="w-4 h-4 text-indigo-600 fill-indigo-600" />}
                    </div>
                    <p className="text-sm text-slate-500">{post.author.college}</p>
                    <p className="text-xs text-slate-400">{post.timestamp}</p>
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <p className="mt-3 text-slate-700 leading-relaxed">{post.content}</p>

              {/* Post Image */}
              {post.image && (
                <div className="mt-3 rounded-xl overflow-hidden">
                  <img src={post.image || "/placeholder.svg"} alt="Post content" className="w-full h-auto" />
                </div>
              )}

              {/* Reaction Stats */}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                <div className="flex gap-4 text-sm text-slate-500">
                  <span>{post.reactions.like + post.reactions.helpful + post.reactions.confused} reactions</span>
                  <span>{post.comments} comments</span>
                </div>
                <div className="flex gap-4 text-sm text-slate-500">
                  <span>{post.reposts} reposts</span>
                  <span>{post.shares} shares</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleReaction(post.id, "like")}
                  className={`flex-1 gap-2 ${post.userReaction === "like" ? "text-pink-600 bg-pink-50" : "text-slate-600"}`}
                >
                  <Heart className={`w-4 h-4 ${post.userReaction === "like" ? "fill-pink-600" : ""}`} />
                  <span className="font-medium">{post.reactions.like}</span>
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleReaction(post.id, "helpful")}
                  className={`flex-1 gap-2 ${post.userReaction === "helpful" ? "text-green-600 bg-green-50" : "text-slate-600"}`}
                >
                  <Lightbulb className={`w-4 h-4 ${post.userReaction === "helpful" ? "fill-green-600" : ""}`} />
                  <span className="font-medium">{post.reactions.helpful}</span>
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleReaction(post.id, "confused")}
                  className={`flex-1 gap-2 ${post.userReaction === "confused" ? "text-amber-600 bg-amber-50" : "text-slate-600"}`}
                >
                  <HelpCircle className={`w-4 h-4 ${post.userReaction === "confused" ? "fill-amber-600" : ""}`} />
                  <span className="font-medium">{post.reactions.confused}</span>
                </Button>
              </div>

              <div className="flex items-center gap-2 mt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-2 text-slate-600"
                  onClick={() => setSelectedPost(post.id)}
                >
                  <MessageCircle className="w-4 h-4" />
                  Comment
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-2 text-slate-600"
                  onClick={() => handleRepost(post.id)}
                >
                  <Repeat2 className="w-4 h-4" />
                  Repost
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-2 text-slate-600"
                  onClick={() => handleShare(post.id)}
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
              </div>

              {/* Comment Input (shown when post is selected) */}
              {selectedPost === post.id && (
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <div className="flex gap-2">
                    <Avatar className="w-8 h-8 rounded-full">
                      <img src="/abstract-geometric-shapes.png" alt="You" className="w-full h-full object-cover" />
                    </Avatar>
                    <div className="flex-1 flex gap-2">
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="flex-1 px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      />
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                        onClick={() => handleAddComment(post.id)}
                        disabled={!commentText.trim()}
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  )
}
