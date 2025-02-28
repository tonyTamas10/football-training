using Flows.DAL.Context;
using Microsoft.AspNetCore.Http;
using NLog;

namespace Flows.BLL.Context
{
    public class BLContext : IDisposable
    {
        #region Members
        private Lazy<FieldsBL> _fieldsBL;
        private Lazy<DALContext> _dalContext;
        private Lazy<ProjectsBL> _projectsBL;
        private Lazy<UsersBL> _usersBL;
        private Lazy<Logger> _logger;
        private Lazy<StageFieldValuesBL> _stageFieldValuesBL;
        private Lazy<StagesBL> _stagesBL;
        private readonly Lazy<IHttpContextAccessor> _httpContextAccessor;
        #endregion Members

        #region Constructor
        public BLContext(IHttpContextAccessor httpContextAccessor)
        {
            _dalContext = new Lazy<DALContext>(() => new DALContext());
            _fieldsBL = new Lazy<FieldsBL>(() => new FieldsBL(this));
            _usersBL = new Lazy<UsersBL>(() => new UsersBL(this));
            _stageFieldValuesBL = new Lazy<StageFieldValuesBL>(() => new StageFieldValuesBL(this));
            _stagesBL = new Lazy<StagesBL>(() => new StagesBL(this));
            _logger = new Lazy<Logger>(() => LogManager.GetCurrentClassLogger());
            _projectsBL = new Lazy<ProjectsBL>(() => new ProjectsBL(this));
            _httpContextAccessor = new Lazy<IHttpContextAccessor>(httpContextAccessor);
        }
        #endregion Constructor

        #region Properties
        public DALContext DALContext => _dalContext.Value;

        public ProjectsBL ProjectsBL => _projectsBL.Value;

        public UsersBL UsersBL => _usersBL.Value;

        public Logger Logger => _logger.Value;

        public StagesBL StagesBL => _stagesBL.Value;

        public StageFieldValuesBL StageFieldValuesBL => _stageFieldValuesBL.Value;

        public FieldsBL FieldsBL => _fieldsBL.Value;

        public IHttpContextAccessor HttpContextAccessor => _httpContextAccessor.Value;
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

            if (_logger.IsValueCreated)
            {
                _logger = null;
            }

            if (_fieldsBL.IsValueCreated)
            {
                _fieldsBL = null;
            }

            if (_stageFieldValuesBL.IsValueCreated)
            {
                _stageFieldValuesBL = null;
            }

            if (_stagesBL.IsValueCreated)
            {
                _stagesBL = null;
            }

            if (_projectsBL.IsValueCreated)
            {
                _projectsBL = null;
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