import React, { useState } from 'react';
import { MessageSquare, Heart, Share2, MoreHorizontal, X, Image as ImageIcon, Send } from 'lucide-react';
import { useCommunityStore } from '../../store/useCommunityStore';

const CreatePostModal = ({ isOpen, onClose }) => {
    const addPost = useCommunityStore((state) => state.addPost);
    const [content, setContent] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        addPost({
            user: 'You', // In a real app, this would come from auth store
            role: 'Farmer',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
            content,
            image: imageUrl || null,
        });

        setContent('');
        setImageUrl('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800">Create Post</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 transition-colors">
                        <X size={24} className="text-gray-500" />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="p-4">
                    <div className="flex gap-3 mb-4">
                        <img 
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" 
                            alt="You" 
                            className="w-10 h-10 rounded-full object-cover" 
                        />
                        <textarea
                            placeholder="What's on your mind regarding farming?"
                            className="w-full mt-1 resize-none outline-none text-gray-800 placeholder:text-gray-400 min-h-[100px]"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            autoFocus
                        />
                    </div>

                    {imageUrl && (
                        <div className="mb-4 relative rounded-lg overflow-hidden group">
                            <img src={imageUrl} alt="Preview" className="w-full max-h-60 object-cover" />
                            <button 
                                type="button"
                                onClick={() => setImageUrl('')}
                                className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    )}

                    <div className="flex items-center gap-2 mb-4 px-12">
                         <div className="flex-1">
                            <input 
                                type="text" 
                                placeholder="Paste image URL (optional)..." 
                                className="w-full text-sm bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-green-500 transition-colors"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                            />
                         </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                        <div className="flex gap-2 text-green-600">
                            {/* Visual only for now */}
                            <button type="button" className="p-2 hover:bg-green-50 rounded-full transition-colors" title="Image URL">
                                <ImageIcon size={20} />
                            </button>
                        </div>
                        <button 
                            type="submit" 
                            disabled={!content.trim()}
                            className="bg-farmer-green hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span>Post</span>
                            <Send size={16} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const CommunityPage = () => {
    const { posts, toggleLike } = useCommunityStore();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    return (
        <div className="bg-farmer-white min-h-screen pb-24">
            <div className="sticky top-0 bg-white/80 backdrop-blur-md z-40 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-800">Community</h1>
                <button 
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-farmer-green text-white px-4 py-1.5 rounded-full text-sm font-medium shadow-md shadow-green-200 hover:bg-green-700 transition-colors"
                >
                    + Post
                </button>
            </div>

            <div className="divide-y divide-gray-100">
                {posts.map((post) => (
                    <div key={post.id} className="bg-white p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <img src={post.avatar} alt={post.user} className="w-10 h-10 rounded-full object-cover" />
                                <div>
                                    <h3 className="font-semibold text-sm text-gray-900">{post.user}</h3>
                                    <p className="text-xs text-gray-500">{post.role} • {post.time}</p>
                                </div>
                            </div>
                            <button className="text-gray-400 hover:bg-gray-100 p-1 rounded-full transition-colors">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>
                        
                        <p className="text-sm text-gray-800 mb-3 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                        
                        {post.image && (
                            <div className="mb-3 rounded-xl overflow-hidden shadow-sm">
                                <img src={post.image} alt="Post content" className="w-full h-auto object-cover" />
                            </div>
                        )}

                        <div className="flex items-center justify-between text-gray-500 pt-2">
                            <button 
                                onClick={() => toggleLike(post.id)}
                                className={`flex items-center gap-1.5 transition-colors ${post.likes > 0 ? 'text-red-500' : 'hover:text-red-500'}`}
                            >
                                <Heart size={20} fill={post.likes > 0 ? "currentColor" : "none"} />
                                <span className="text-xs font-medium">{post.likes}</span>
                            </button>
                            <button className="flex items-center gap-1.5 hover:text-blue-500 transition-colors">
                                <MessageSquare size={20} />
                                <span className="text-xs font-medium">{post.comments}</span>
                            </button>
                            <button className="flex items-center gap-1.5 hover:text-green-500 transition-colors">
                                <Share2 size={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <CreatePostModal 
                isOpen={isCreateModalOpen} 
                onClose={() => setIsCreateModalOpen(false)} 
            />
        </div>
    );
};

export default CommunityPage;

