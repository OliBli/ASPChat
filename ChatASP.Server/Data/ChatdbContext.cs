using ChatASP.Server.Models; // for User
using Microsoft.EntityFrameworkCore;

namespace ChatASP.Server.Data
{
    public class ChatDbContext : DbContext
    {
        public ChatDbContext(DbContextOptions<ChatDbContext> options)
            : base(options) { }

        public DbSet<User> Users { get; set; }
    }
}
