import { Skill } from 'openclaw';

/**
 * 文件操作技能
 */

export default {
  id: 'file-operations',
  name: '文件操作',
  description: '读写、整理文件',

  async execute({ action, path, content }) {
    const fs = await import('fs/promises');
    
    try {
      switch (action) {
        case 'read':
          const data = await fs.readFile(path, 'utf-8');
          return { success: true, data };
          
        case 'write':
          await fs.writeFile(path, content, 'utf-8');
          return { success: true, message: `已写入 ${path}` };
          
        case 'list':
          const files = await fs.readdir(path);
          return { success: true, data: files };
          
        case 'exists':
          const exists = await fs.access(path).then(() => true).catch(() => false);
          return { success: true, exists };
          
        default:
          return { success: false, error: '未知操作' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};
