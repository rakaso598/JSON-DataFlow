export const checkPermission = (requiredAction) => {
  return async (request, reply) => {
    const role = request.headers['x-role'] || 'viewer';

    const permissions = {
      admin: ['CREATE', 'READ', 'UPDATE', 'DELETE'],
      ai: ['READ', 'UPDATE'],
      viewer: ['READ']
    };

    if (!(permissions[role] || []).includes(requiredAction)) {
      return reply.code(403).send({ error: '권한이 없습니다.' });
    }
  };
};