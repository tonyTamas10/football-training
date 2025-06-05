using Flows.DAL.Context;
using Flows.DAL.Repositories;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;
using NLog;

namespace Flows.BLL.Context
{
    public class BLContext : IDisposable
    {
        #region Members
        private Lazy<DALContext> _dalContext;
        private Lazy<UsersBL> _usersBL;
        private Lazy<TrainingsBL> _trainingsBL;
        private Lazy<PlayersBL> _playersBL;
        private Lazy<PlayerTrainingResultsBL> _playerTrainingResultsBL;
        private Lazy<Logger> _logger;
        private readonly Lazy<IHttpContextAccessor> _httpContextAccessor;
        private readonly Lazy<IConfiguration> _configuration;
        #endregion Members

        #region Constructor
        public BLContext(IHttpContextAccessor httpContextAccessor, IConfiguration configuration)
        {
            _dalContext = new Lazy<DALContext>(() => new DALContext());
            _usersBL = new Lazy<UsersBL>(() => new UsersBL(this));
            _trainingsBL = new Lazy<TrainingsBL>(() => new TrainingsBL(this));
            _playersBL = new Lazy<PlayersBL>(() => new PlayersBL(this));
            _playerTrainingResultsBL = new Lazy<PlayerTrainingResultsBL>(() => new PlayerTrainingResultsBL(this));
            _logger = new Lazy<Logger>(() => LogManager.GetCurrentClassLogger());
            _httpContextAccessor = new Lazy<IHttpContextAccessor>(httpContextAccessor);
            _configuration = new Lazy<IConfiguration>(() => configuration);
        }
        #endregion Constructor

        #region Properties
        public DALContext DALContext => _dalContext.Value;

        public UsersBL UsersBL => _usersBL.Value;
        public TrainingsBL TrainingsBL => _trainingsBL.Value;
        public PlayersBL PlayersBL => _playersBL.Value;
        public PlayerTrainingResultsBL PlayerTrainingResultsBL => _playerTrainingResultsBL.Value;
        public Logger Logger => _logger.Value;

        public IHttpContextAccessor HttpContextAccessor => _httpContextAccessor.Value;
        public IConfiguration Configuration => _configuration.Value;
        #endregion Properties

        #region Methods
        private void Dispose(bool shouldDispose)
        {
            if (!shouldDispose)
            {
                return;
            }

            if (_dalContext.IsValueCreated)
            {
                _dalContext = null;
            }

            if (_usersBL.IsValueCreated)
            {
                _usersBL = null;
            }

            if (_trainingsBL.IsValueCreated)
            {
                _trainingsBL = null;
            }

            if (_playersBL.IsValueCreated)
            {
                _playersBL = null;
            }

            if (_playerTrainingResultsBL.IsValueCreated)
            {
                _playerTrainingResultsBL = null;
            }

            if (_logger.IsValueCreated)
            {
                _logger = null;
            }
        }
        #endregion Methods

        #region IDisposable Implementation
        public void Dispose()
        {
            Dispose(true);
            GC.SuppressFinalize(this);
        }
        #endregion IDisposable Implementation

        #region Destructor
        ~BLContext() => Dispose(false);
        #endregion Destructor
    }
}