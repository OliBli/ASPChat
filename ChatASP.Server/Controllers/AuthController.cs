
    using ChatASP.Server.Models;
    using Microsoft.AspNetCore.Mvc;  
    using ChatASP.Server.Models.DTO;
    using BCrypt.Net;
    using System.Linq;
    using ChatASP.Server.Data;        

    namespace ChatASP.Server.Controllers
    {
        [ApiController]
        [Route("api/auth")]
        public class AuthController : ControllerBase
        {
            private readonly ChatDbContext _db;

            public AuthController(ChatDbContext db)
            {
                _db = db;
            }

       
            [HttpPost("register")]
            public IActionResult Register([FromBody] RegisterDTO register)
            {
                if (_db.Users.Any(u => u.Username == register.Username))
                {
                    return BadRequest("Username already exists");
                }


                
                var user = new User
                {
                    Username = register.Username,
                    Email = register.Email,
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword(register.Password),
                };

                
                _db.Users.Add(user);
                _db.SaveChanges();

               
                return Ok(new { message = "User registered successfully" });
            }

           
          
            [HttpPost("login")]
            public IActionResult Login([FromBody] LoginDTO login)
            {
                
                var user = _db.Users.FirstOrDefault(u => u.Username == login.Username);

                if (user == null)
                    return Unauthorized("Invalid username or password");

                
                bool isPasswordValid =BCrypt.Net.BCrypt.Verify(login.Password, user.PasswordHash);

                if (!isPasswordValid)
                    return Unauthorized("Invalid username or password");

               
                string token = "user-token-" + user.Id;

               
                return Ok(new { token, role = "user" });
            }
        } 
    }
